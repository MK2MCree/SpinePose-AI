"""In-process adapter for the official WowType v0.7.14 C API."""
import ctypes as C
import threading
from pathlib import Path

ROOT = Path(__file__).resolve().with_name('wowtype-0.7.14')
lock = threading.Lock()
instance = None


class WowType:
    def __init__(self, root):
        lib = C.CDLL(str(root / 'libwowtype_core.so'))
        ptr, text, size = C.c_void_p, C.c_char_p, C.c_size_t
        signatures = {
            'abi_version': (C.c_int, []),
            'engine_new': (ptr, [text, text]),
            'engine_set_context': (C.c_int, [ptr, text]),
            'engine_set_max_candidates': (C.c_int, [ptr, C.c_uint]),
            'engine_input': (ptr, [ptr, text]),
            'engine_predict_next': (ptr, [ptr, text, size]),
            'candidates_len': (size, [ptr]),
            'candidates_text': (text, [ptr, size]),
            'candidates_consumed': (size, [ptr, size]),
            'candidates_free': (None, [ptr])
        }
        for name, (result, args) in signatures.items():
            fn = getattr(lib, 'wowtype_' + name)
            fn.argtypes, fn.restype = args, result
        if lib.wowtype_abi_version() // 1000 != 1:
            raise RuntimeError('Unsupported WowType ABI')
        self.handle = lib.wowtype_engine_new(bytes(root / 'lexicon.tsv'), bytes(root / 'words.lm'))
        if not self.handle:
            raise RuntimeError('WowType dictionary unavailable')
        lib.wowtype_engine_set_max_candidates(self.handle, 16)
        self.lib = lib

    def query(self, spelling, context):
        lib, handle = self.lib, self.handle
        lib.wowtype_engine_set_context(handle, context.encode())
        candidates = (lib.wowtype_engine_input(handle, spelling.encode()) if spelling else
                      lib.wowtype_engine_predict_next(handle, context.encode(), 12))
        if not candidates:
            return []
        try:
            result = []
            for i in range(min(lib.wowtype_candidates_len(candidates), 32)):
                value = lib.wowtype_candidates_text(candidates, i)
                if value:
                    result.append({'text': value.decode(), 'consumed':
                        min(len(spelling), lib.wowtype_candidates_consumed(candidates, i)) if spelling else 0})
            return result
        finally:
            lib.wowtype_candidates_free(candidates)


def lookup(spelling, context):
    global instance
    with lock:
        if instance is None:
            instance = WowType(ROOT)
        return instance.query(spelling, context)
