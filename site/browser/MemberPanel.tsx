import { useEffect, useState, useRef, type FormEvent } from "react";
import { loadMembers, mutateMember, ApiError } from "./dashboard-api";
import { roleLabels, type Member, type MemberList } from "./dashboard-model";

export function MemberPanel({ caseId, enabled }: { caseId: string; enabled: boolean }) {
  const [opened, setOpened] = useState(false);
  const [members, setMembers] = useState<MemberList | null>(null);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [busy, setBusy] = useState(false);
  const [revision, setRevision] = useState(0);
  const [confirm, setConfirm] = useState<string | null>(null);
  const [permissionLost, setPermissionLost] = useState(false);
  const controllerRef = useRef<AbortController | null>(null);
  useEffect(() => {
    if (!opened || !enabled) return;
    const controller = new AbortController();
    void loadMembers(caseId, controller.signal).then((data) => { if (!controller.signal.aborted) setMembers(data); }).catch((error: unknown) => {
      if (controller.signal.aborted) return;
      setError(error instanceof Error ? error.message : "成员列表读取失败。");
      if (error instanceof ApiError && [401, 403].includes(error.status)) { setPermissionLost(true); setMembers(null); }
    });
    return () => controller.abort();
  }, [caseId, opened, enabled, revision]);
  useEffect(() => () => controllerRef.current?.abort(), []);
  const allowed = enabled && !permissionLost && members?.can_manage_members;
  async function change(method: "POST" | "PUT" | "DELETE", payload: { username?: string; role?: string }, userId?: string) {
    if (!allowed || busy) return;
    const controller = new AbortController(); controllerRef.current = controller;
    setBusy(true); setError(""); setNotice("");
    try {
      await mutateMember(caseId, method, payload, userId, controller.signal);
      if (controller.signal.aborted) return;
      setConfirm(null); setNotice(method === "DELETE" ? "访问权限已撤销。" : "成员权限已保存。");
      const next = await loadMembers(caseId, controller.signal);
      if (!controller.signal.aborted) setMembers(next);
    } catch (error) {
      if (controller.signal.aborted) return;
      setError(error instanceof Error ? error.message : "修改失败，请重试。");
      if (error instanceof ApiError && [401, 403].includes(error.status)) { setPermissionLost(true); setMembers(null); }
    } finally { if (!controller.signal.aborted) setBusy(false); }
  }
  function add(event: FormEvent<HTMLFormElement>) {
    event.preventDefault(); const form = event.currentTarget; const data = new FormData(form);
    const username = String(data.get("username") || "").trim(), role = String(data.get("role") || "");
    if (!username || !members?.supported_roles.includes(role)) return;
    void change("POST", { username, role });
  }
  const row = (member: Member) => <tr key={member.user_id}>
    <th scope="row">{member.username || member.user_id}<small>{member.active ? "有效" : "已失效"}{member.expires_at ? ` · 到期 ${new Date(member.expires_at).toLocaleDateString("zh-CN")}` : ""}</small></th>
    <td>{member.immutable ? (roleLabels[member.role] || member.role) : <select aria-label={`${member.username || member.user_id}的角色`} value={member.role} disabled={busy || !allowed} onChange={(event) => void change("PUT", { role: event.target.value }, member.user_id)}>{members?.supported_roles.map((role) => <option key={role} value={role}>{roleLabels[role] || role}</option>)}</select>}</td>
    <td>{member.immutable ? "固定权限" : confirm === member.user_id ? <div className="hd-confirm"><span>撤销此成员访问？</span><button type="button" disabled={busy} onClick={() => void change("DELETE", {}, member.user_id)}>确认撤销</button><button type="button" disabled={busy} onClick={() => setConfirm(null)}>取消</button></div> : <button type="button" disabled={busy || !allowed} onClick={() => setConfirm(member.user_id)}>撤销</button>}</td>
  </tr>;
  return <details className="hd-members" onToggle={(event) => setOpened(event.currentTarget.open)}>
    <summary>病例成员与访问权限</summary>
    {!enabled ? <p className="hd-muted">仅病例所有者可管理成员。演示病例不开放成员管理。</p> : <>
      <p className="hd-muted">添加已注册账号；修改和撤销立即影响此病例的访问。所有者权限保持固定。</p>
      {error && <p role="alert" className="hd-error">{error} {!permissionLost && <button onClick={() => { setError(""); setRevision((value) => value + 1); }}>重新读取</button>}</p>}
      <p role="status" className="hd-notice">{notice}</p>
      {!members && !error && <p role="status">正在读取成员…</p>}
      {members && <><div className="hd-table-scroll"><table><caption className="hd-sr">当前病例成员</caption><thead><tr><th>账号</th><th>角色</th><th>操作</th></tr></thead><tbody>{members.members.map(row)}</tbody></table></div>
        <form className="hd-member-form" onSubmit={add} aria-label="添加病例成员">
          <label>已注册用户名<input name="username" required maxLength={32} autoComplete="off" disabled={busy || !allowed} /></label>
          <label>访问角色<select name="role" aria-label="访问角色" defaultValue="researcher" disabled={busy || !allowed}>{members.supported_roles.map((role) => <option key={role} value={role}>{roleLabels[role] || role}</option>)}</select></label>
          <button className="hd-primary" type="submit" disabled={busy || !allowed}>{busy ? "正在保存…" : "添加成员"}</button>
        </form>
      </>}
    </>}
  </details>;
}
