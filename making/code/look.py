# look.py : reads any sound file as one row of numbers; needs ffmpeg
import subprocess,numpy as np
F='ffmpeg'
def load(p,sr=32000): return np.frombuffer(subprocess.run([F,'-v','error','-i',p,'-ac','1','-ar',str(sr),'-f','f32le','-'],capture_output=True).stdout,'<f4').copy()
