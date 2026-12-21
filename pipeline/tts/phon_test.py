"""Show how the Hebrew front end reads spelling variants (IPA), to pick lexicon entries. Usage: python phon_test.py "word1" "word2" ..."""
import sys
from renikud_onnx import G2P
from huggingface_hub import snapshot_download
d = snapshot_download("notmax123/BlueV3-onnx", allow_patterns=["frontend/*"], local_dir="bluev3_onnx")
import glob
w = (glob.glob(f"{d}/frontend/renikud/*.onnx") or [None])[0]
g = G2P(w)
for t in sys.argv[1:]: print(f"{t}  ->  {g.phonemize(t)}", flush=True)
