/* Native desktop client for the versioned, per-case gait service. */
(() => {
  'use strict';
  const $ = (id) => document.getElementById(id);
  const terminal = new Set(['completed', 'rejected', 'failed', 'cancelled']);
  const stateNames = {uploading:'上传中',queued:'排队中',running:'分析中',completed:'已完成',rejected:'需调整素材',failed:'分析失败',cancelled:'已取消'};
  const stageNames = {queued:'等待计算资源',preparing:'准备视频',loading:'加载模型',model_loading:'加载模型',preview:'生成预览',gpu_check:'GPU 自检',device_check:'检查本地 GPU',tracking:'目标跟踪',target_selection:'等待选择人物',segmentation:'提取轮廓',segmenting:'提取轮廓',inference:'模型推理',classification:'分类推理',classifying:'分类推理',reporting:'整理报告',completed:'分析完成',total:'总计'};
  const state = {caseId:null,currentCase:null,job:null,report:null,file:null,objectUrl:null,view:'original',audience:'personal',poll:null,upload:null,playing:false,loop:false,fps:30,health:null,loadingJob:false,rerunning:false};
  const videos = {original:$('gait-video-original'),overlay:$('gait-video-overlay'),masks:$('gait-video-masks')};
  const query = new URLSearchParams(location.search);
  const safeUrl = (value) => {if(!value)return '';try{const u=new URL(value,location.href);return u.origin===location.origin && ['http:','https:'].includes(u.protocol) ? u.href : '';}catch{return '';}};
  const human = (value) => value == null ? '—' : typeof value==='object' ? JSON.stringify(value) : String(value);
  const number = (value,digits=1) => Number.isFinite(Number(value)) ? Number(value).toLocaleString('zh-CN',{maximumFractionDigits:digits}) : '—';
  function message(text,tone='normal',id='gait-message') {$(id).textContent=text||'';$(id).dataset.tone=tone;}
  async function api(path,options={}) {const response=await fetch(path,{credentials:'same-origin',...options});const data=await response.json().catch(()=>({}));if(!response.ok || (data.code && ![200,201,202].includes(data.code)))throw new Error(data.message||data.detail||`请求失败（${response.status}）`);return data;}
  function json(body) {return {method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(body)};}
  function contextLinks() {document.querySelectorAll('[data-context-link]').forEach(link=>{const u=new URL(link.getAttribute('href'),location.href);u.searchParams.set('mode','real');if(state.caseId)u.searchParams.set('case_id',state.caseId);link.href=u.pathname+u.search;});}
  function useCase(record) {state.currentCase=record;state.caseId=record?.id||record?.case_id||state.caseId;$('gait-case-label').textContent=record?.title||'当前检查';if(state.caseId){const u=new URL(location.href);u.searchParams.set('case_id',state.caseId);history.replaceState({},'',u.pathname+u.search+u.hash);window.MindSpineCaseContext?.setCaseId(state.caseId);$('gait-case-report').href=`/api/cases/${encodeURIComponent(state.caseId)}/report.pdf`; $('gait-case-report').removeAttribute('aria-disabled');} contextLinks();}
  function syncStudio() {
    const job=state.job;
    const done=job&&terminal.has(job.status);
    const pending=state.report&&!$('gait-target-prompt').hidden;
    const busy=state.starting || state.upload || (job&&!done);
    const phase=busy?'processing':pending?'selection':done?'result':state.file?'preview':'empty';
    const steps={
      empty:[1,'选择步态片段','选一段全身入镜的自然行走视频。支持 MP4、MOV、AVI 和 MKV。'],
      preview:[1,'确认步态片段','检查画面是否清晰，确认片段和检查归属后开始评估。'],
      processing:[2,job?'正在评估':'正在准备视频','分析完成后，可对照原视频、跟踪轨迹与剪影。'],
      selection:[2,'确认被测人物','请对照跟踪叠加中的编号选择本人。逐人分析的结果不能合并归档。'],
      result:[3,job?.status==='completed'?'核对评估结果':'核对本次任务',
        isMultiReport()?'各位人物分别列出。请明确选择一位并完成单人分析后再归档。':
        job?.status==='completed'?'对照视频中的跟踪人物，查看采集质量与模型输出。':'请查看处理说明，调整视频或设置后重新分析。']
    };
    const [step,title,copy]=steps[phase];
    $('gait-studio').dataset.phase=phase;
    $('gait-step-count').textContent=`第 ${step} 步，共 3 步`;
    $('gait-step').textContent=title;
    $('gait-intro').textContent=copy;
    $('gait-filename-row').hidden=!state.file && !job;
    $('gait-start').hidden=phase!=='preview';
    $('gait-dropzone').hidden=Boolean(busy);
    $('gait-dropzone').className=phase==='empty'?'btn primary full':'btn link full';
    $('gait-dropzone').textContent=phase==='empty'?'选择视频':'更换视频';
    $('gait-case-choice').parentElement.hidden=phase!=='preview';
    $('gait-results').hidden=!done;
    $('gait-results-link').hidden=!done||pending;
    $('gait-results-link').textContent=job?.status==='completed'?'查看评估结果':'查看处理详情';
    $('gait-views').hidden=![videos.overlay,videos.masks].some(v=>v.getAttribute('src'));
    if(done)$('gait-progress-wrap').hidden=true;
    const video=state.report?.source?.video;
    const local=state.file && videos.original.getAttribute('src')===state.objectUrl;
    const w=video?.width || (local && videos.original.videoWidth);
    const h=video?.height || (local && videos.original.videoHeight);
    const duration=Number(videos.original.duration || videos.masks.duration || video?.duration_seconds);
    $('gait-length-row').hidden=!(Number.isFinite(duration)&&duration>0&&(job||state.file));
    $('gait-length').textContent=`${number(duration,2)} 秒`;
    $('gait-size-row').hidden=!(w&&h);
    $('gait-size').textContent=w&&h?`${w} × ${h}`:'—';
  }

  function settings(config=false){
    if (config) $('gait-setup').open=true;
    if (!$('gait-settings').open) $('gait-settings').showModal();
  }
  function bindStudio(){
    $('gait-more').addEventListener('click',()=>settings());
    $('gait-open-config').addEventListener('click',()=>settings(true));
    $('gait-results-link').addEventListener('click',()=>{
      $('gait-results').focus({preventScroll:true});
      $('gait-results').scrollIntoView({block:'start'});
    });
    document.querySelectorAll('.gait-studio [data-close]').forEach(button=>{
      button.addEventListener('click',()=>button.closest('dialog').close());
    });
    $('gait-placeholder').addEventListener('click',()=>$('gait-file').click());
    for(const type of ['dragenter','dragover','dragleave','drop']){
      $('gait-player').addEventListener(type,event=>{
        event.preventDefault();
        $('gait-studio').classList.toggle('dragging',type==='dragenter'||type==='dragover');
        if(type==='drop')pickFile(event.dataTransfer.files[0]);
      });
    }
    const showCapture=()=>{if(location.hash==='#capture'){
      const native=document.querySelector('.gait-actions .terminal-camera-button');
      if(native){native.focus();return;}
      $('capture').open=true;
      $('capture').scrollIntoView({block:'nearest'});
    }};
    window.addEventListener('hashchange',showCapture);
    window.addEventListener('DOMContentLoaded',()=>{
      showCapture();
      if(query.get('terminal_view')==='history')settings();
    },{once:true});
    $('gait-verified').addEventListener('change',()=>{
      $('gait-confirm-save').disabled=!$('gait-verified').checked||$('gait-archive').disabled;
    });
    let reviewing=null;
    $('gait-archive').addEventListener('click',()=>{
      if(!state.job||isMultiReport()||$('gait-archive').disabled)return;
      reviewing=state.job;
      $('gait-verified').checked=false;
      $('gait-confirm-save').disabled=true;
      $('gait-archive-target').textContent=[$('gait-case-label').textContent,$('gait-file-name').textContent,$('gait-target-note').textContent].join(' · ');
      $('gait-confirm').showModal();
    });
    $('gait-confirm-save').addEventListener('click',()=>{
      $('gait-confirm').close();
      if(reviewing===state.job && $('gait-verified').checked && !$('gait-archive').disabled)review(true);
    });
    syncStudio();
  }

  // Only sample the small, authenticated mask clip. Never seek a local original
  // or mutate the visible player's time position when decoding thumbnails.
  let frameSampler=null;
  function clearFrames(){
    if(frameSampler){
      frameSampler.onloadedmetadata=frameSampler.onseeked=frameSampler.onerror=null;
      frameSampler.removeAttribute('src');
      frameSampler.load();
      frameSampler=null;
    }
    $('gait-frames').replaceChildren();
    $('gait-frames').hidden=true;
  }
  function sampleMasks(){
    const src=videos.masks.getAttribute('src');
    if(!src||state.view!=='masks'||frameSampler||$('gait-frames').children.length)return;
    const sampler=frameSampler=document.createElement('video');
    sampler.muted=true;
    sampler.playsInline=true;
    const frames=[];
    const stop=()=>{
      sampler.onseeked=sampler.onloadedmetadata=sampler.onerror=null;
      sampler.removeAttribute('src');
      sampler.load();
      if(sampler===frameSampler)frameSampler=null;
    };
    sampler.onerror=stop;
    sampler.onloadedmetadata=()=>{
      if(!Number.isFinite(sampler.duration)||sampler.duration<=0)return stop();
      const count=Math.min(8,Math.max(1,Math.round(state.fps*sampler.duration)));
      const next=()=>{sampler.currentTime=sampler.duration*(frames.length+.5)/count;};
      sampler.onseeked=()=>{
        if(sampler!==frameSampler||videos.masks.getAttribute('src')!==src)return stop();
        const button=document.createElement('button'),canvas=document.createElement('canvas');
        canvas.width=canvas.height=88;
        const ctx=canvas.getContext('2d');
        if(!ctx)return stop();
        ctx.drawImage(sampler,0,0,88,88);
        const time=sampler.currentTime;
        button.type='button';
        button.setAttribute('aria-label',`剪影 ${frames.length+1}，第 ${time.toFixed(2)} 秒`);
        button.append(canvas);
        button.onclick=()=>{
          if(state.view!=='masks')return;
          videos.masks.pause();
          videos.masks.currentTime=time;
          syncTime(time,videos.masks,true);
        };
        frames.push(button);
        if(frames.length<count){next();return;}
        stop();
        const strip=$('gait-frames');
        strip.replaceChildren(...frames);
        strip.hidden=state.view!=='masks';
        selectFrame(videos.masks.currentTime);
      };
      next();
    };
    sampler.src=src;
  }
  function selectFrame(time){
    const strip=$('gait-frames');
    if(strip.hidden||!strip.children.length||!videos.masks.duration)return;
    const i=Math.min(strip.children.length-1,Math.floor(time/videos.masks.duration*strip.children.length));
    Array.from(strip.children).forEach((b,k)=>b.setAttribute('aria-pressed',String(i===k)));
  }
  function resetPlayback(){
    clearFrames();
    state.fps=30;
    $('gait-media-note').textContent='';
    $('gait-media-label').hidden=true;
    $('gait-time').textContent='00:00 / 00:00';
    $('gait-seek').value=0;
    ['gait-frame-prev','gait-frame-next','gait-play','gait-seek'].forEach(id=>$(id).disabled=true);
  }

  function addSetupFields() {
    const config=$('gait-setup');
    config.querySelector('div').replaceChildren();const wrap=config.querySelector('div');
    const fields=[['gait-start-seconds','开始位置（秒）','number','0'],['gait-end-seconds','结束位置（秒，可留空）','number',''],['gait-analysis-mode','分析范围','select',''],['gait-track-id','被测人物编号','select',''],['gait-device','计算设备','select','']];
    fields.forEach(([id,label,type,value])=>{const l=document.createElement('label');l.className='ms-field';l.append(label);const input=document.createElement(type==='select'?'select':'input');input.id=id;if(type==='select'){const opts=id==='gait-track-id'?[['','自动选择目标']]:id==='gait-analysis-mode'?[['single','分析一位被测者'],['all','逐人分析（多人研究视图）']]:[['auto','自动选择 GPU（不可用则暂停）'],['cuda','仅 GPU / CUDA'],['cpu','CPU（可能需要较长时间）']];opts.forEach(([v,t])=>input.add(new Option(t,v)));}else{input.type=type;input.value=value;input.min='0';input.step='0.1';}l.append(input);wrap.append(l);});
    const cpuLabel=document.createElement('label');cpuLabel.className='ms-note';const cpu=document.createElement('input');cpu.type='checkbox';cpu.id='gait-allow-cpu';cpu.checked=false;cpuLabel.append(cpu,' GPU 不可用时，允许改用 CPU（可能耗时数十分钟）');wrap.append(cpuLabel);
    $('gait-analysis-mode').addEventListener('change',()=>{const all=$('gait-analysis-mode').value==='all';$('gait-track-id').disabled=all;if(all)$('gait-track-id').value='';});
    const note=document.createElement('p');note.className='ms-note';note.textContent='画面编号只是人物跟踪 ID，不是分类标签。多人结果分别展示；选定病例本人后才能归档。可复用的跟踪缓存由服务校验。';wrap.append(note);
    const caseLabel=document.createElement('label');caseLabel.className='ms-field';caseLabel.append('检查归属');const select=document.createElement('select');select.id='gait-case-choice';select.add(new Option('新建本次检查（推荐）','new'));select.add(new Option('使用当前病例','current'));caseLabel.append(select);$('gait-start').before(caseLabel);
    $('gait-select-target').addEventListener('click',()=>{settings(true);$('gait-analysis-mode').value='single';$('gait-track-id').disabled=false;$('gait-track-id').focus();message('对照跟踪叠加中的人物编号，选择被测者后重新分析。','normal','gait-media-note');});
    $('gait-analyze-selected').addEventListener('click',()=>{const target=$('gait-target-choice').value;if(target===''){message('请先选择画面中的一位被测者。','error','gait-media-note');return;}selectSubject(target);});
    $('gait-analyze-all').addEventListener('click',()=>{$('gait-analysis-mode').value='all';$('gait-track-id').value='';$('gait-track-id').disabled=true;rerun();});
    $('gait-retry-cpu').addEventListener('click',()=>{$('gait-device').value='cpu';rerun();});
  }
  function options() {
    const start=Number($('gait-start-seconds').value||0),endValue=$('gait-end-seconds').value;
    const end=endValue===''?null:Number(endValue);
    if(!Number.isFinite(start)||start<0||end!==null&&(!Number.isFinite(end)||end<=start))throw new Error('结束时间应大于开始时间。');
    const mode=$('gait-analysis-mode').value,track=$('gait-track-id').value;
    if(mode!=='all'&&track!==''&&(!Number.isInteger(Number(track))||Number(track)<0))throw new Error('请选择有效的人物编号。');
    // Explicit nulls clear inherited rerun options, including a previous selected target/time range.
    return {start_seconds:start,end_seconds:end,device:$('gait-device').value,analysis_mode:mode,
      target_track_id:mode==='all'||track===''?null:Number(track),allow_cpu_fallback:$('gait-allow-cpu').checked===true};
  }
  function isMultiReport() {return state.report?.multi_subject===true||state.job?.options?.analysis_mode==='all';}
  function updateArchiveState() {$('gait-archive').disabled=state.job?.status!=='completed'||!state.report||isMultiReport();$('gait-archive-note').textContent=isMultiReport()?'多人结果不能归入一个人的健康档案。请在对应人物卡中选定本人，完成单人分析后再归档。':'归档后可在健康档案与 Agent 中引用本次评估。';}
  function selectSubject(id) {const select=$('gait-track-id');if(![...select.options].some(o=>o.value===String(id)))select.add(new Option(`人物 ${id}`,String(id)));select.value=String(id);$('gait-analysis-mode').value='single';select.disabled=false;return rerun();}
  function setProgress(progress,label) {$('gait-progress-wrap').hidden=false;const p=Math.max(0,Math.min(100,Number(progress)||0));$('gait-progress-bar').style.width=`${p}%`;$('gait-progress-number').textContent=`${Math.round(p)}%`;$('gait-progress-label').textContent=label;}
  function clearDerivedVideos() {['overlay','masks'].forEach(kind=>{const video=videos[kind];video.pause();video.removeAttribute('src');video.load();video.hidden=true;});setView('original');}
  function pickFile(file) {if(!file||$('gait-file').disabled)return;if(!/\.(mp4|mov|avi|mkv)$/i.test(file.name)&&!file.type.startsWith('video/')){message('请选择 MP4、MOV、AVI 或 MKV 视频。','error');return;}if(state.starting||state.loadingJob||state.rerunning||state.saving||state.upload||state.job&&!terminal.has(state.job.status)){message('请等待当前任务完成，或先取消任务。','error');return;}state.file=file;state.job=null;state.report=null;const link=new URL(location.href);link.searchParams.delete('job_id');history.replaceState({},'',link.pathname+link.search);$('gait-track-id').replaceChildren(new Option('自动选择目标',''));$('gait-start-seconds').value='0';$('gait-end-seconds').value='';clearTimeout(state.poll);if(state.objectUrl)URL.revokeObjectURL(state.objectUrl);state.objectUrl=URL.createObjectURL(file);Object.values(videos).forEach(v=>{v.pause();v.removeAttribute('src');v.load();});videos.original.src=state.objectUrl;$('gait-file-name').textContent=`${file.name} · ${number(file.size/1024/1024)} MB`;$('gait-start').disabled=false;$('gait-placeholder').hidden=true;$('gait-media-label').hidden=false;$('gait-progress-wrap').hidden=true;$('gait-review-notes').value='';$('gait-review-state').textContent='尚未归档';resetResult();setView('original');message('');syncStudio();}
  function resetResult() {resetPlayback();message('','normal','gait-review-message');$('gait-quality-note').textContent='';$('gait-quality-summary').replaceChildren();$('gait-state').textContent='等待分析';$('gait-state').className='ms-chip';$('gait-result-label').textContent='等待分析结果';$('gait-result-note').textContent='完成视频分析后，显示三类模型分数。';$('gait-scores').replaceChildren();$('gait-subject-results').replaceChildren();$('gait-target-prompt').hidden=true;$('gait-retry-cpu').hidden=true;$('gait-runtime').textContent='实际计算设备将在任务启动后显示。';$('gait-artifacts').replaceChildren();$('gait-quality-state').textContent='待评估';$('gait-quality-details').textContent='暂无数据';['gait-rerun','gait-save-notes','gait-archive','gait-select-target','gait-analyze-selected','gait-analyze-all'].forEach(id=>$(id).disabled=true);$('gait-report').removeAttribute('href');$('gait-report').setAttribute('aria-disabled','true');document.querySelectorAll('[data-view]').forEach(b=>b.disabled=b.dataset.view!=='original');}
  async function createCase() {if($('gait-case-choice').value==='current'&&state.caseId)return;const title=`步态检查 ${new Date().toLocaleDateString('zh-CN')} ${new Date().toLocaleTimeString('zh-CN',{hour:'2-digit',minute:'2-digit'})}`;const data=await api('/api/cases',json({title,care_scope:'spine_exam'}));const record=data.case||data; if(!record.id&&!record.case_id)throw new Error('未收到新检查编号。');useCase(record);}
  function uploadFile(form) {return new Promise((resolve,reject)=>{const xhr=new XMLHttpRequest();state.upload=xhr;xhr.open('POST','/api/gait/jobs');xhr.responseType='json';xhr.upload.onprogress=e=>{if(e.lengthComputable)setProgress(e.loaded/e.total*100,'正在上传视频');};xhr.onload=()=>{state.upload=null;const data=xhr.response||{};if(xhr.status>=200&&xhr.status<300)resolve(data);else reject(new Error(data.message||data.detail||`上传失败（${xhr.status}）`));};xhr.onerror=()=>{state.upload=null;reject(new Error('上传连接中断，请检查本地服务。'));};xhr.onabort=()=>{state.upload=null;reject(new Error('上传已取消。'));};xhr.send(form);});}
  async function start() {
    if(!state.file||state.starting||state.upload||state.loadingJob)return;
    const file=state.file;
    state.starting=true;
    $('gait-start').disabled=true;
    syncStudio();
    try {
      const config=options();
      await createCase();
      const form=new FormData();
      form.append('file',file,file.name);
      form.append('case_id',state.caseId);
      form.append('options_json',JSON.stringify(config));
      $('gait-cancel').hidden=false;
      setProgress(0,'正在上传视频');
      message('');
      const data=await uploadFile(form);
      await useJob(data.job);
      await historyList();
    } catch(error) {
      message(error.message,'error');
      $('gait-progress-wrap').hidden=true;
      $('gait-start').disabled=false;
    } finally {
      state.starting=false;
      syncStudio();
    }
  }
  function statusOf(job) {return job.status||job.state||'queued';}
  function renderJob(job) {job.status=statusOf(job);state.job=job;const done=terminal.has(job.status);$('gait-state').textContent=stateNames[job.status]||job.status;$('gait-state').className='ms-chip '+(job.status==='completed'?'good':['failed','rejected'].includes(job.status)?'warn':'');setProgress(job.progress,job.message||stageNames[job.stage]||job.stage||stateNames[job.status]);$('gait-cancel').hidden=done;$('gait-start').disabled=!done||!state.file;$('gait-rerun').disabled=!done;$('gait-save-notes').disabled=!done;updateArchiveState();renderRuntime(job.runtime||{});$('gait-review-state').textContent=job.review?.selected?'已采用本次结果':job.review?.archived?'已归档 · 未采用':'尚未归档';$('gait-review-state').className='ms-chip '+(job.review?.archived?'good':'');if(document.activeElement!==$('gait-review-notes'))$('gait-review-notes').value=job.review?.notes||'';if(['failed','rejected'].includes(job.status))message(job.message||'本次评估未完成，请查看素材或调整设置后重试。','error');const target=job.options?.target_track_id;$('gait-target-note').textContent=job.options?.analysis_mode==='all'?'分析范围：逐人分析（人物编号不代表健康分类）':target==null?'目标选择：自动':`被测人物编号：${target}`;$('gait-file-name').textContent=job.filename||job.source_filename||state.file?.name||'已保存视频';syncStudio();}
  async function useJob(job) {clearTimeout(state.poll);state.job=job;state.report=null;$('gait-start-seconds').value=String(job.options?.start_seconds||0);$('gait-end-seconds').value=job.options?.end_seconds==null?'':String(job.options.end_seconds);$('gait-device').value=job.options?.device||'auto';$('gait-analysis-mode').value=job.options?.analysis_mode||'single';$('gait-allow-cpu').checked=job.options?.allow_cpu_fallback===true;$('gait-track-id').disabled=$('gait-analysis-mode').value==='all';renderJob(job);const id=job.id||job.job_id;const url=new URL(location.href);url.searchParams.set('job_id',id);if(job.case_id){useCase({id:job.case_id,title:job.case_title||(state.caseId===job.case_id&&state.currentCase?.title)||'当前步态检查'});url.searchParams.set('case_id',job.case_id);}history.replaceState({},'',url.pathname+url.search);contextLinks();if(terminal.has(statusOf(job))){await loadReport(id);return;}schedulePoll(id);}
  function schedulePoll(id) {clearTimeout(state.poll);state.poll=setTimeout(async()=>{try{const data=await api(`/api/gait/jobs/${encodeURIComponent(id)}`);if((state.job?.id||state.job?.job_id)!==id)return;renderJob(data.job);if(terminal.has(statusOf(data.job))){await loadReport(id);await historyList();}else schedulePoll(id);}catch(error){message(`${error.message} 页面将重试连接。`,'error');schedulePoll(id);}},1800);}
  async function openJob(id, expectedCase = null) {
    if(state.loadingJob||state.starting||state.rerunning||state.saving||state.upload)return;
    state.loadingJob=true;
    try{
      const data=await api(`/api/gait/jobs/${encodeURIComponent(id)}`);
      if (expectedCase && data.job?.case_id !== expectedCase) {
        message('任务与所选病例不一致，请从病例记录重新选择。','error');
        const url = new URL(location.href);
        url.searchParams.delete('job_id');
        history.replaceState({},'',url.pathname+url.search);
        return;
      }
      if(!data.job)throw new Error('未找到这次评估。');
      if(state.objectUrl)URL.revokeObjectURL(state.objectUrl);
      state.objectUrl=null;
      state.file=null;
      state.report=null;
      message('');
      Object.values(videos).forEach(v=>{v.pause();v.removeAttribute('src');v.load();v.hidden=true;});
      $('gait-placeholder').hidden=false;
      resetResult();
      await useJob(data.job);
      await historyList();
    }catch(error){message(error.message,'error');}finally{state.loadingJob=false;}
  }
  async function loadReport(id) {try{const data=await api(`/api/gait/jobs/${encodeURIComponent(id)}/report`);if((state.job?.id||state.job?.job_id)!==id)return;state.report=data.report||{};renderReport();}catch(error){if((state.job?.id||state.job?.job_id)===id&&state.job?.status==='completed')message(`结果已完成，报告暂未读取：${error.message}`,'error');}}
  function modelClassName(value) {return ({negative:'阴性类',neutral:'中间类',positive:'阳性类'})[String(value).toLowerCase()]||human(value);}
  function predictionLabel(prediction) {let value=prediction?.label_zh??prediction?.label??prediction?.class_name??prediction?.predicted_class??prediction?.prediction;if(value==null&&prediction?.predicted_class_id!=null)value=prediction.class_order?.[prediction.predicted_class_id];if(Number.isInteger(value)&&prediction?.class_order?.[value])value=prediction.class_order[value];return value==null?'分类分数':modelClassName(value);}
  function scoreEntries(prediction) {const scores=prediction?.scores||prediction?.probabilities||prediction?.class_scores||{};const entries=Array.isArray(scores)?scores.map((item,index)=>item&&typeof item==='object'?[item.label_zh||item.label||item.class_name||item.class||`类别 ${index+1}`,item.score??item.probability??item.value]:[prediction?.labels?.[index]||prediction?.class_order?.[index]||`类别 ${index+1}`,item]):Object.entries(scores);return entries.map(([label,value])=>[modelClassName(label),value]);}
  function appendScores(container,prediction) {
    let count=0;
    scoreEntries(prediction).forEach(([label,value])=>{if(value==null)return;const raw=Number(value);if(!Number.isFinite(raw))return;count++;const pct=raw<=1?raw*100:raw;const row=document.createElement('div');row.className='gait-score';const name=document.createElement('span');name.textContent=label;const track=document.createElement('span');track.className='gait-score-track';const fill=document.createElement('i');fill.style.width=`${Math.max(0,Math.min(100,pct))}%`;track.append(fill);const val=document.createElement('b');val.textContent=`${number(pct)}%`;row.append(name,track,val);container.append(row);});
    return count;
  }
  function renderSubjects(report) {
    const list=$('gait-subject-results');list.replaceChildren();
    if(!report.multi_subject)return;
    $('gait-scores').replaceChildren();
    const subjects=Array.isArray(report.subject_results)?report.subject_results:[];
    $('gait-result-label').textContent=`逐人分析 · ${subjects.length} 位人物`;
    $('gait-result-note').textContent='每个人物独立提取轮廓、检查质量并推理。编号与跟踪叠加一致，不代表诊断；质量不合格者单独说明原因。';
    subjects.forEach(subject=>{
      const card=document.createElement('article');card.className='gait-subject-card';
      const heading=document.createElement('h4');heading.textContent=`人物 ${human(subject.track_id)}`;
      const research=subject.research_demo===true;
      const prediction=subject.prediction||(research?subject.raw_model_prediction:null);
      const label=document.createElement('p');label.className='ms-note';
      label.textContent=prediction?`${research?'研究模式原始输出':'模型输出'}：${predictionLabel(prediction)}`:subject.status==='failed'?'该人物分析失败，未生成分类。':'该人物未满足分析条件，未生成分类。';
      card.append(heading,label);
      if(prediction)appendScores(card,prediction);
      const quality=document.createElement('p');quality.className='ms-note';
      quality.textContent=`有效轮廓：${human(subject.quality?.valid_frames)} 帧 · 质量：${subject.quality?.passed===true?'通过':subject.quality?.passed===false?'需复核':'待评估'}`;card.append(quality);
      const issues=Array.isArray(subject.quality?.issues)?subject.quality.issues:[];
      issues.forEach(issue=>{const p=document.createElement('p');p.className='ms-note';p.textContent=issue.message||'请复核该人物的采集条件。';card.append(p);});
      if(Number.isInteger(Number(subject.track_id))&&subject.track_id!=null){const button=document.createElement('button');button.type='button';button.className='btn secondary';button.textContent=`选择人物 ${subject.track_id}，单独分析后归档`;button.addEventListener('click',()=>selectSubject(subject.track_id));card.append(button);}
      list.append(card);
    });
  }
  function renderRuntime(runtime={}) {
    const device=runtime.actual_device||runtime.device_effective||runtime.selected_device||runtime.device;
    const lines=[];
    if(device){const isGpu=String(device).startsWith('cuda');lines.push(`实际计算：${isGpu?'GPU / CUDA':String(device).toUpperCase()}${runtime.gpu_name?` · ${runtime.gpu_name}`:''}`);}
    if(runtime.fallback_reason)lines.push(`设备说明：${human(runtime.fallback_reason)}`);
    [['detector_device','人体检测'],['classifier_device','分类'],['segmenter_device','轮廓提取']].forEach(([key,label])=>{if(runtime[key])lines.push(`${label}：${String(runtime[key]).startsWith('cuda')?'GPU':String(runtime[key]).toUpperCase()}`);});
    if(runtime.cache_reused===true||runtime.tracking_cache_reused===true||runtime.cache_used===true)lines.push('已复用校验通过的跟踪缓存');
    if(runtime.cpu_fallback===true)lines.push('本次经允许后改用 CPU');
    if(runtime.elapsed_seconds!=null&&Number.isFinite(Number(runtime.elapsed_seconds)))lines.push(`已用时 ${number(runtime.elapsed_seconds)} 秒`);
    const timings=runtime.stage_timings_seconds||runtime.stage_timings||runtime.timings||runtime.stage_seconds||{};
    Object.entries(timings).forEach(([key,value])=>{const seconds=typeof value==='object'?value?.seconds:value;if(seconds!=null&&Number.isFinite(Number(seconds)))lines.push(`${stageNames[key]||key}：${number(seconds)} 秒`);});
    $('gait-runtime').textContent=lines.join(' · ')||'实际计算设备将在任务启动后显示。';
    $('gait-runtime').dataset.tone=device==='cpu'?'warning':'normal';
    $('gait-retry-cpu').hidden=!(state.job?.status==='failed'&&(runtime.error_code==='cuda_preflight_failed'||(!device&&runtime.fallback_reason)));
  }
  function renderScores(report) {
    const research=report.research_demo===true||report.analysis?.mode==='research_demo';
    const prediction=report.prediction||(research?report.raw_model_prediction:null);
    const summary=typeof report.analysis?.summary==='string'?report.analysis.summary:'';
    $('gait-result-label').textContent=prediction?`${research?'研究模式 · ':''}${predictionLabel(prediction)}`:'本次未生成分类结论';
    $('gait-result-note').textContent=prediction?(research?'以下为研究模式原始模型分数，不是临床结论。':summary||'以下为本次视频的模型分类分数。'):report.quality?.passed===false?'请查看质量详情，调整采集条件或目标后重新分析。':summary||'当前结果没有分类输出，可查看推理详情。';
    $('gait-scores').replaceChildren();
    if(!appendScores($('gait-scores'),prediction)){const p=document.createElement('p');p.className='ms-note';p.textContent='当前结果未包含分类分数。';$('gait-scores').append(p);}
  }
  function qualitySummary(report) {
    const q=report.quality||{},t=report.tracking||{},a=report.analysis||{};
    const pending=report.requires_target_selection===true;
    const stateText=pending?'等待选择人物':report.multi_subject?`${human(q.subjects_passed)} / ${human(q.subjects_total)} 人通过`:q.passed===true?'通过':q.passed===false?'需调整采集':'待评估';
    $('gait-quality-state').textContent=stateText;
    $('gait-quality-state').className='ms-chip '+(q.passed===true?'good':q.passed===false?'warn':'');
    $('gait-quality-details').textContent=JSON.stringify({quality:q,tracking:t,analysis:a,raw_model_prediction:report.raw_model_prediction||undefined},null,2);
    const list=$('gait-quality-summary');list.replaceChildren();
    const rows=[['采集质量',stateText],['有效轮廓帧',pending?'选择人物后提取':report.multi_subject?'见逐人结果':q.valid_frames],['处理帧数',q.sampled_frames],['有效覆盖率',pending?'选择人物后评估':report.multi_subject?'见逐人结果':q.usable_coverage==null?'—':`${number(q.usable_coverage*100)}%`],['被测人物编号',pending?'尚未选定':report.multi_subject?'分别分析':t.selected_track_id],['原视频帧率',report.source?.video?.fps?`${number(report.source.video.fps)} fps`:'—']];
    rows.forEach(([key,value])=>{const row=document.createElement('div'),dt=document.createElement('dt'),dd=document.createElement('dd');dt.textContent=key;dd.textContent=human(value);row.append(dt,dd);list.append(row);});
    const fallbacks={short_clip:'片段较短，建议补充更完整的自然行走视频。',other_people:'画面中存在其他人物，请确认跟踪目标一致。',manual_review:'请复核目标身份、全身入镜及遮挡情况。',insufficient_frames:'有效轮廓帧不足，请补充更长且清晰的行走片段。',low_coverage:'有效覆盖不足，请减少遮挡并保持全身可见。',border_touch:'人物接近画面边缘，请调整拍摄范围。',small_person:'目标在画面中偏小，请适当调整拍摄距离。',low_motion:'有效运动变化不足，请使用自然行走片段。'};
    const severity={error:'需调整',warning:'建议复核',info:'提示'};
    const note=$('gait-quality-note');note.replaceChildren();
    const issues=Array.isArray(q.issues)?q.issues:[];
    issues.forEach(issue=>{const row=document.createElement('p');row.style.marginTop='7px';row.style.color=issue.severity==='error'?'var(--ms-danger)':issue.severity==='warning'?'var(--ms-warning)':'';const clean=typeof issue.message==='string'&&!issue.message.includes('\ufffd')?issue.message:null;row.textContent=`${severity[issue.severity]||'提示'} · ${clean||fallbacks[issue.code]||`请复核采集条件（${issue.code||'quality'}）`}`;note.append(row);});
    if(!issues.length)note.textContent=q.passed===true?'本次采集质量检查通过。':'完整质控数据可在详情中查看。';
  }
  function renderTracks(tracking) {
    const select=$('gait-track-id'),choice=$('gait-target-choice');
    const previous=state.job?.options?.target_track_id==null?'':String(state.job.options.target_track_id);
    select.replaceChildren(new Option('自动选择目标',''));choice.replaceChildren(new Option('请选择被测者',''));
    const candidates=tracking?.candidates||tracking?.tracks||tracking?.track_candidates||[];
    const entries=(Array.isArray(candidates)?candidates:Object.values(candidates)).filter(track=>track&&Number.isInteger(Number(track.track_id??track.id))&&(track.track_id??track.id)!=null);
    entries.forEach(track=>{const id=track.track_id??track.id,frames=track.frame_count??(Array.isArray(track.frames)?track.frames.length:track.frames);const label=`人物 ${id}${frames?` · ${frames} 帧`:''}`;select.add(new Option(label,String(id)));choice.add(new Option(label,String(id)));});
    select.value=[...select.options].some(o=>o.value===previous)?previous:'';choice.value=select.value;
    const done=terminal.has(state.job?.status);$('gait-select-target').disabled=!done||!entries.length;
    $('gait-analyze-selected').disabled=!done||!entries.length;$('gait-analyze-all').disabled=!done||!entries.length;
    const pending=state.report?.requires_target_selection===true||state.report?.quality?.issues?.some(issue=>issue.code==='ambiguous_target'&&issue.severity==='error');
    $('gait-target-prompt').hidden=!pending;
    if(pending){$('gait-result-label').textContent='请选择被测者，或逐人分析';$('gait-result-note').textContent='已检测到多个人物，尚未执行分类。请选择跟踪叠加中对应的人物编号；符合条件的缓存会复用，无需重复上传。';$('gait-state').textContent='等待选择人物';message('检测到多个候选人物。请选择一位，或点击“分别分析所有人物”。');}
  }
  function renderArtifacts(report) {const urls=report.file_urls||{};const list=$('gait-artifacts');list.replaceChildren();let videoSources={};Object.entries(urls).forEach(([name,value])=>{const url=safeUrl(typeof value==='string'?value:value?.url);if(!url)return;const link=document.createElement('a');link.className='gait-artifact';link.href=url;link.target='_blank';link.rel='noopener';link.textContent=name;const caption=document.createElement('span');caption.textContent='打开成果 ↗';link.append(caption);list.append(link);if(/\.(mp4|webm|mov)(?:\?|$)/i.test(name)||/\.(mp4|webm|mov)(?:\?|$)/i.test(url)){if(/input_preview|original|source|input/i.test(name))videoSources.original=url;else if(/mask|silhouette/i.test(name))videoSources.masks=url;else if(/overlay|tracking|track/i.test(name))videoSources.overlay=url;}});Object.entries(videoSources).forEach(([kind,url])=>{if(videos[kind].src!==url){videos[kind].src=url;videos[kind].load();}});document.querySelectorAll('[data-view]').forEach(button=>button.disabled=!videos[button.dataset.view].getAttribute('src'));if(!list.children.length){const p=document.createElement('p');p.className='ms-note';p.textContent='本次评估没有可下载的中间成果。';list.append(p);}if(videos.original.getAttribute('src')||Object.values(videoSources).length){$('gait-placeholder').hidden=true;$('gait-media-label').hidden=false;if(!videos[state.view].getAttribute('src'))state.view=Object.keys(videoSources)[0]||'original';setView(report.requires_target_selection&&videoSources.overlay?'overlay':videoSources.masks?'masks':state.view);}const reportEntry=Object.entries(urls).find(([name])=>/\.pdf$/i.test(name)||/report\.html$/i.test(name));if(reportEntry){$('gait-report').textContent=/\.pdf$/i.test(reportEntry[0])?'下载本次步态报告 ↓':'打开本次步态报告 ↗';$('gait-report').href=safeUrl(reportEntry[1]);$('gait-report').target='_blank';$('gait-report').removeAttribute('aria-disabled');}else{$('gait-report').removeAttribute('href');$('gait-report').setAttribute('aria-disabled','true');}const fps=Number(report.preview?.fps||report.source?.video?.fps||report.video?.fps||report.metadata?.fps);if(Number.isFinite(fps)&&fps>0)state.fps=fps;}
  function renderReport() {if(!state.report)return;renderScores(state.report);renderSubjects(state.report);qualitySummary(state.report);renderTracks(state.report.tracking);renderArtifacts(state.report);renderRuntime({...state.report.runtime||state.report.performance||state.job?.runtime||{},tracking_cache_reused:state.report.tracking?.cache_reused||state.report.runtime?.tracking_cache_reused,elapsed_seconds:state.report.elapsed_seconds});updateArchiveState();$('gait-model-version').textContent=`ScoNet · ${state.report.report_view_version||'2.0.1'}`;syncStudio();}
  async function historyList() {try{const data=await api('/api/gait/jobs');const list=$('gait-history');list.replaceChildren();const jobs=data.jobs||[];jobs.slice(0,15).forEach(job=>{const id=job.id||job.job_id;const button=document.createElement('button');button.className='gait-history-item';button.setAttribute('aria-current',String(id===(state.job?.id||state.job?.job_id)));const title=document.createElement('strong');title.textContent=job.filename||job.title||id;const meta=document.createElement('span');const date=document.createElement('time');const d=new Date(typeof job.created_at==='number'?job.created_at*1000:job.created_at);date.textContent=Number.isNaN(d.getTime())?'':d.toLocaleDateString('zh-CN');const status=document.createElement('b');status.style.fontWeight='400';status.textContent=stateNames[statusOf(job)]||statusOf(job);meta.append(date,status);button.append(title,meta);button.addEventListener('click',()=>{$('gait-settings').close();openJob(id)});list.append(button);});if(!jobs.length)list.textContent='还没有步态评估。导入首段视频开始。';}catch(error){$('gait-history').textContent=error.message;}}
  async function cancel() {if(state.upload){state.upload.abort();return;}const id=state.job?.id||state.job?.job_id;if(!id)return;try{await api(`/api/gait/jobs/${encodeURIComponent(id)}`,{method:'DELETE'});const data=await api(`/api/gait/jobs/${encodeURIComponent(id)}`);await useJob(data.job);await historyList();message('任务已取消。');}catch(error){message(error.message,'error');}}
  async function rerun() {const id=state.job?.id||state.job?.job_id;if(!id||state.rerunning||state.loadingJob||state.saving||!terminal.has(state.job.status))return;state.rerunning=true;['gait-rerun','gait-analyze-selected','gait-analyze-all'].forEach(id=>$(id).disabled=true);try{const data=await api(`/api/gait/jobs/${encodeURIComponent(id)}/rerun`,json({options:options()}));resetResult();clearDerivedVideos();await useJob(data.job);await historyList();message('已创建新的分析任务，原结果仍保留；符合条件的跟踪缓存会自动复用。');}catch(error){message(error.message,'error');$('gait-rerun').disabled=false;if(state.report)renderTracks(state.report.tracking);}finally{state.rerunning=false;}}
  async function review(archive) {const id=state.job?.id||state.job?.job_id;if(!id||state.saving||state.loadingJob||state.rerunning)return;if(archive&&isMultiReport()){message('请先选定病例本人并完成单人分析，多人结果不能合并归档。','error','gait-review-message');return;}if(archive&&(!state.report||state.job?.status!=='completed'))return;state.saving=true;$('gait-save-notes').disabled=true;$('gait-archive').disabled=true;try{const data=await api(`/api/gait/jobs/${encodeURIComponent(id)}/review`,json({notes:$('gait-review-notes').value.trim(),...(archive?{archive:true}:{})}));if(data.job)renderJob(data.job);else{const refreshed=await api(`/api/gait/jobs/${encodeURIComponent(id)}`);renderJob(refreshed.job);}message(archive?'已归入病例，并采用本次评估结果。':'备注已保存。','normal','gait-review-message');}catch(error){message(error.message,'error','gait-review-message');$('gait-save-notes').disabled=false;updateArchiveState();}finally{state.saving=false;}}
  function activeVideo() {return videos[state.view];}
  function formatTime(seconds) {if(!Number.isFinite(seconds))return '00:00';return `${String(Math.floor(seconds/60)).padStart(2,'0')}:${String(Math.floor(seconds%60)).padStart(2,'0')}`;}
  function syncTime(time,source=activeVideo(),force=false) {selectFrame(time);Object.values(videos).forEach(v=>{if(v!==source&&v.readyState>=1&&(force||Math.abs(v.currentTime-time)>.08))v.currentTime=Math.min(time,v.duration||time);});$('gait-seek').value=String(time);$('gait-time').textContent=`${formatTime(time)} / ${formatTime(source.duration)}`;}
  function playable(){
    const v=activeVideo(),ready=v.readyState>=1&&Boolean(v.getAttribute('src'));
    ['gait-play','gait-frame-prev','gait-frame-next','gait-seek'].forEach(id=>$(id).disabled=!ready);
    if(ready)$('gait-seek').max=String(v.duration||1);
    $('gait-play').setAttribute('aria-label',v.paused?'播放视频':'暂停视频');
  }
  function setView(view) {
    const previous=activeVideo();
    const time=previous?.currentTime||0;
    const wasPlaying=previous&&!previous.paused;
    Object.values(videos).forEach(v=>v.pause());
    state.view=view;
    Object.entries(videos).forEach(([kind,v])=>v.hidden=kind!==view||!v.getAttribute('src'));
    document.querySelectorAll('[data-view]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.view===view)));
    const local=state.objectUrl&&videos.original.getAttribute('src')===state.objectUrl;
    $('gait-media-label').textContent={original:local?'原始视频':'视频片段',overlay:'跟踪叠加',masks:'连续剪影'}[view];
    $('gait-frames').hidden=view!=='masks'||!$('gait-frames').children.length;
    const next=activeVideo();
    playable();
    if(next.readyState>=1){
      next.currentTime=Math.min(time,next.duration||time);
      syncTime(next.currentTime,next,true);
      if(view==='masks')sampleMasks();
    }
    if(wasPlaying)next.play().catch(()=>{});
  }
  function stepFrame(direction){
    const video=activeVideo();
    if(!video.readyState)return;
    video.pause();
    video.currentTime=Math.max(0,Math.min(video.duration||0,video.currentTime+direction/state.fps));
    syncTime(video.currentTime,video,true);
  }
  function bindPlayer() {
    Object.values(videos).forEach(video=>{
      video.addEventListener('loadedmetadata',()=>{
        if(video===activeVideo()){
          playable();
          syncTime(video.currentTime,video);
          if(state.view==='masks')sampleMasks();
        }
        syncStudio();
      });
      video.addEventListener('timeupdate',()=>{if(video===activeVideo())syncTime(video.currentTime,video);});
      ['play','pause','ended'].forEach(name=>video.addEventListener(name,()=>{if(video===activeVideo())playable()}));
      video.addEventListener('error',()=>{
        if(video===activeVideo()&&video.getAttribute('src')){
          message('此视频格式无法在浏览器预览，仍可提交分析或下载原文件查看。','normal','gait-media-note');
          playable();
        }
      });
    });
    $('gait-play').addEventListener('click',()=>{
      const video=activeVideo();
      if(video.paused)video.play().catch(()=>message('浏览器暂时无法播放此文件。','error','gait-media-note'));
      else video.pause();
    });
    $('gait-seek').addEventListener('input',()=>{
      const v=activeVideo();
      v.currentTime=Number($('gait-seek').value);
      syncTime(v.currentTime,v,true);
    });
    $('gait-frame-prev').addEventListener('click',()=>stepFrame(-1));
    $('gait-frame-next').addEventListener('click',()=>stepFrame(1));
    $('gait-player').tabIndex=0;
    $('gait-player').setAttribute('aria-label','视频预览，空格播放或暂停，方向键逐帧查看');
    $('gait-player').addEventListener('keydown',event=>{
      if(event.target!==$('gait-player')||!['ArrowLeft','ArrowRight',' '].includes(event.key))return;
      event.preventDefault();
      if(event.key===' ')$('gait-play').click();
      else stepFrame(event.key==='ArrowLeft'?-1:1);
    });
    $('gait-speed').addEventListener('change',()=>Object.values(videos).forEach(v=>v.playbackRate=Number($('gait-speed').value)));
    $('gait-loop').addEventListener('click',()=>{
      state.loop=!state.loop;
      Object.values(videos).forEach(v=>v.loop=state.loop);
      $('gait-loop').setAttribute('aria-pressed',String(state.loop));
    });
    document.querySelectorAll('[data-view]').forEach(b=>b.addEventListener('click',()=>setView(b.dataset.view)));
  }
  async function init() {
    addSetupFields();
    bindStudio();
    bindPlayer();
    document.querySelectorAll('[data-audience]').forEach(button=>button.addEventListener('click',()=>{
      state.audience=button.dataset.audience;
      document.querySelectorAll('[data-audience]').forEach(x=>x.setAttribute('aria-pressed',String(x===button)));
      $('gait-quality-details').closest('details').open=state.audience==='doctor';
    }));
    $('gait-file').addEventListener('change',()=>pickFile($('gait-file').files[0]));
    const drop=$('gait-dropzone');
    drop.addEventListener('click',()=>$('gait-file').click());
    for(const type of ['dragenter','dragover','dragleave','drop']){
      drop.addEventListener(type,event=>{
        event.preventDefault();
        $('gait-studio').classList.toggle('dragging',type==='dragenter'||type==='dragover');
        if(type==='drop')pickFile(event.dataTransfer.files[0]);
      });
    }
    $('gait-start').addEventListener('click',start);
    $('gait-cancel').addEventListener('click',cancel);
    $('gait-refresh').addEventListener('click',historyList);
    $('gait-rerun').addEventListener('click',()=>{$('gait-settings').close();rerun()});
    $('gait-save-notes').addEventListener('click',()=>review(false));
    document.querySelectorAll('a[aria-disabled]').forEach(a=>a.addEventListener('click',event=>{
      if(a.getAttribute('aria-disabled')==='true'){event.preventDefault();message('报告将在结果生成后开放。');}
    }));
    window.addEventListener('beforeunload',()=>{
      clearTimeout(state.poll);
      clearFrames();
      if(state.objectUrl)URL.revokeObjectURL(state.objectUrl);
    });
    const requested = query.get('case_id');
    const route = requested ? `/api/cases/${encodeURIComponent(requested)}/workspace` : '/api/cases/default/workspace';
    const [health,workspace]=await Promise.allSettled([api('/api/gait/health'),api(route)]);
    if(health.status==='fulfilled'){
      state.health=health.value.health;
      $('gait-service').textContent=state.health?.available?'计算服务就绪':'计算服务待就绪';
      $('gait-service').className='ms-chip '+(state.health?.available?'good':'warn');
    }else{
      $('gait-service').textContent='服务暂不可用';
      $('gait-service').className='ms-chip warn';
      message(health.reason.message,'error');
    }
    const current = workspace.status === 'fulfilled' ? workspace.value.workspace?.case : null;
    if (current?.id && (!requested || requested === current.id)) {
      useCase(current);
    } else if (requested) {
      $('gait-case-label').textContent='所选病例不可用';
      message('无法核实所选病例，请从健康中心重新进入。','error');
      $('gait-start').disabled = true;
      $('gait-dropzone').disabled = true;
      $('gait-placeholder').disabled = true;
      $('gait-refresh').disabled = true;
      $('gait-file').disabled = true;
      $('gait-dropzone').setAttribute('aria-disabled','true');
      return;
    } else{$('gait-case-label').textContent='请登录后创建检查';message('请先登录本地账号，再导入并保存评估。','error');const link=document.createElement('a');link.href='login.html';link.className='btn secondary';link.textContent='登录账号 ↗';$('gait-message').after(link);}await historyList();if(query.get('job_id'))await openJob(query.get('job_id'), requested);if(query.get('audience')==='doctor')document.querySelector('[data-audience=doctor]').click();}
  init();
})();
