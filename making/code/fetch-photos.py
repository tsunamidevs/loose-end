# fetch-photos.py : asks the museums whether each photograph is free (CC0) and only then fetches it into photos/
import json,io,os,urllib.request as u
from PIL import Image
H={'User-Agent':'Mozilla/5.0'}; os.makedirs('photos',exist_ok=True); get=lambda a:u.urlopen(u.Request(a,headers=H),timeout=60).read()
def keep(n,a): im=Image.open(io.BytesIO(get(a))).convert('RGB'); im.thumbnail((1600,1600)); im.save(f'photos/{n}.jpg',quality=92); print(n,im.size)
for n,a in dict(rabbit='1966.449',guttus='1985.176',teapot='2022.168').items():
    r=json.loads(get('https://openaccess-api.clevelandart.org/api/artworks/'+a))['data']; assert r['share_license_status']=='CC0'; keep(n,r['images']['print']['url'])
r=json.loads(get('https://collectionapi.metmuseum.org/public/collection/v1/objects/544227')); assert r['isPublicDomain']; keep('hippo',r['primaryImage'])
