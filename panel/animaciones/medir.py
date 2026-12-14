"""Measures each loop against its source picture: motion per frame, the jump where the loop closes,
how much of the picture moves, colour drift, and how faithful and steady the parts that should stay still are.
Use: python3 medir.py <tag> <video folder> key [key...]   e.g.  python3 medir.py v2 out mag leadec
Reads src/<key>.jpg and <video folder>/<key>.mp4; writes qa/<tag>.json and qa/<tag>-<key>.jpg
(four frames and a heat map of what moves). Folder: this script's own, or ANIM_DIR if set."""
import os, subprocess, numpy as np, json, sys
from PIL import Image
B=os.environ.get("ANIM_DIR") or os.path.dirname(os.path.abspath(__file__))
def frames(path, w, h):
    raw = subprocess.run(["ffmpeg","-v","error","-i",path,"-vf",f"scale={w}:{h}:flags=area","-f","rawvideo","-pix_fmt","rgb24","-"],capture_output=True,check=True).stdout
    return np.frombuffer(raw,np.uint8).reshape(-1,h,w,3).astype(np.float32)
def psnr(a,b,m=None):
    d=(a-b)**2
    if m is not None: d=d[m]
    mse=d.mean(dtype=np.float64); return 99.0 if mse<1e-9 else 10*np.log10(255**2/mse)
def run(k, vid, src, outdir, tag):
    im=Image.open(src).convert("RGB"); W,H=im.size; w,h=W//2,H//2
    S=np.asarray(im.resize((w,h),Image.BOX),np.float32)
    F=frames(vid,w,h); n=len(F)
    cons=np.array([np.abs(F[i+1]-F[i]).mean(dtype=np.float64) for i in range(n-1)])
    seam=np.abs(F[0]-F[-1]).mean(dtype=np.float64)
    std=F.std(0).mean(-1)                      # temporal std per pixel
    moving=(std>2.0)                           # pixels that visibly move
    static=(std<0.8)
    tone=(F.astype(np.float64).mean((0,1,2))-S.astype(np.float64).mean((0,1)))       # mean RGB shift vs source
    pop=np.abs(F[0]-S).mean(dtype=np.float64)                  # poster(source) -> frame0 jump
    r=dict(k=k,frames=n,motion_med=float(np.median(cons)),motion_max=float(cons.max()),
           seam=float(seam),seam_ratio=float(seam/max(np.median(cons),1e-6)),
           coverage=float(moving.mean()*100),tone_shift=[round(float(x),2) for x in tone],
           tone_abs=float(np.abs(tone).mean()),pop=float(pop),
           psnr_static=float(psnr(F[0],S,static)),flicker_static=float(std[static].mean()) if static.any() else 0.0)
    # heat map + frames sheet
    hm=np.clip(std/12.0,0,1); heat=(np.stack([hm*255,hm*120,(1-hm)*60],-1)*0.65+S*0.35).astype(np.uint8)
    pick=[F[int(n*f)] for f in (0,0.25,0.5,0.75)]
    tiles=[Image.fromarray(x.astype(np.uint8)) for x in pick]+[Image.fromarray(heat)]
    sh=Image.new("RGB",(w*5+40,h),"white")
    for i,t in enumerate(tiles): sh.paste(t,(i*(w+10),0))
    sh.resize((sh.width//2,sh.height//2)).save(f"{outdir}/{tag}-{k}.jpg",quality=80)
    return r
if __name__=="__main__":
    if len(sys.argv)<4: sys.exit(__doc__)
    tag=sys.argv[1]; viddir=sys.argv[2]; keys=sys.argv[3:]
    if not os.path.isabs(viddir): viddir=os.path.join(B,viddir)
    os.makedirs(f"{B}/qa",exist_ok=True)
    res=[run(k,f"{viddir}/{k}.mp4",f"{B}/src/{k}.jpg",f"{B}/qa",tag) for k in keys]
    json.dump(res,open(f"{B}/qa/{tag}.json","w"),indent=1)
    print(f"{'k':10}{'mov':>6}{'max':>6}{'seam':>6}{'ratio':>6}{'cov%':>6}{'tone':>6}{'pop':>6}{'psnrS':>7}{'flick':>6}")
    for r in res: print(f"{r['k']:10}{r['motion_med']:6.2f}{r['motion_max']:6.2f}{r['seam']:6.2f}{r['seam_ratio']:6.1f}{r['coverage']:6.1f}{r['tone_abs']:6.2f}{r['pop']:6.2f}{r['psnr_static']:7.1f}{r['flicker_static']:6.2f}")
