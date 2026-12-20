import bpy as b, random
from math import pi,cos,sin
from mathutils import Vector
from pathlib import Path
b.ops.wm.read_factory_settings(use_empty=True)
s=b.context.scene
random.seed(31)
M=b.ops.mesh
colors={}
def finish(c,r=0):
 o=b.context.object
 if c not in colors:
  m=colors[c]=b.data.materials.new(c);m.diffuse_color=tuple((i/255)**2.2 for i in bytes.fromhex(c))+(1,)
  m.use_nodes=True
  m.node_tree.nodes.get('Principled BSDF').inputs['Base Color'].default_value=m.diffuse_color
 o.data.materials.append(colors[c])
 if r:
  a=o.modifiers.new('Rounded edges','BEVEL');a.width=r;a.segments=4
  o.modifiers.new('Normals','WEIGHTED_NORMAL')
 return o
def box(p,d,c,r=.035):
 M.primitive_cube_add(size=1,location=p);o=b.context.object;o.dimensions=d;b.ops.object.transform_apply(location=False,rotation=False,scale=True);return finish(c,r)
def disc(p,r,h,c,w=False):
 M.primitive_cylinder_add(vertices=64,location=p,radius=r,depth=h,rotation=(pi/2 if w else 0,0,0));return finish(c,min(.035,h*.24))
def ball(p,d,c):
 M.primitive_uv_sphere_add(segments=24,ring_count=16,location=p);o=finish(c);o.scale=d;b.ops.object.shade_smooth();return o
def label(t,p,h,c):
 b.ops.object.text_add(location=p,rotation=(pi/2,0,0));o=finish(c);f=o.data;f.body=t;f.align_x=f.align_y='CENTER';f.size=h;f.extrude=.015;f.bevel_depth=.008
G='105447';Y='FFB920';C='FFF1CA';W='AC5731';D='332438';R='FF6345';L='93CB57'
box((0,0,-.63),(200,200,.2),'A9DCD2')
for z,r,h,c in [(-.32,4.6,.42,W),(-.1,4.65,.2,L),(.005,3.35,.04,'F2CE8D')]:disc((0,0,z),r,h,c)
for i in range(4):disc((.25,-2.8-i*.45,.04),.36,.06,C).scale.y=.58
box((0,0,1.14),(4,1.65,1.3),G,.11)
for z,c in [(.59,Y),(1.76,C),(1.88,W)]:box((0,0,z),(4.23,1.89,.13),c)
for x in [-1.57,1.57]:
 for y in [-1,1]:
  for k,(r,c) in enumerate([(.56,D),(.43,C),(.35,W),(.13,Y)]):disc((x,y*(1+k*.045),.585),r,.19,c,True)
for x in [-1.91,1.91]:
 for y in [-.69,.69]:box((x,y,2.94),(.13,.13,2.05),W)
for i in range(11):
 x=(i-5)*.43;c=[Y,C][i%2]
 for j in [-1,1]:
  box((x,j*.64,4.15),(.435,1.43,.16),c,.05).rotation_euler.x=-j*.44
  disc((x,j*1.27,3.82),.215,.13,c,True)
box((0,-1.37,3.86),(3.08,.16,.84),Y,.08)
box((0,-1.46,3.86),(2.97,.1,.74),G,.05)
label('KriPing',(0,-1.53,3.88),.69,C)
label('K E R I P I K',(0,-.84,1.31),.225,C);label('P I S A N G',(0,-.84,1.01),.22,Y)
for i,c in enumerate([R,Y,G,W,Y,R]):
 x=(i-2.5)*.51
 box((x,-.28,2.32),(.46,.29,.75),c,.075);box((x,-.28,2.69),(.47,.14,.065),c,.01);disc((x,-.435,2.34),.15,.025,C,True);label('K',(x,-.46,2.34),.21,G)
for x,y,h in [(-3.42,.94,2.8),(2.58,2.45,3.32),(-2,3,2.35)]:
 disc((x,y,h/2),.16,h,W)
 for dx,dz,c in [(-.44,0,'338A55'),(.43,.13,'63AE46'),(0,.65,'8DC94C')]:ball((x+dx,y,h+dz),(.74,.76,.88),c)
for i in range(37):
 a=-.54+i*.122;x,y=3.93*cos(a),3.93*sin(a);r=random.uniform(.25,.58)
 ball((x,y,.18),(r,r,r),random.choice([G,'54AD51','BEDD43']))
 if i%2:
  for j in range(5):ball((x+.106*cos(j*1.257),y-.23,.21+r+.106*sin(j*1.257)),(.085,)*3,C if i%3 else R)
  ball((x,y-.3,.21+r),(.075,)*3,Y)
x,y=2.58,-1.73
for j in [-1,1]:
 ball((x+j*.17,y,.16),(.16,.23,.14),D);ball((x+j*.35,y,.64),(.12,.13,.23),'EA9556')
ball((x,y,.59),(.37,.31,.46),G);ball((x,y,1.21),(.48,.44,.45),'FFA962')
for j in [-1,1]:ball((x+j*.17,y-.414,1.22),(.043,.043,.077),D)
disc((x,y,1.51),.58,.095,Y);ball((x,y,1.52),(.43,.43,.32),Y);disc((x,y,1.59),.435,.08,G)
def aim(o,z):o.rotation_euler=(Vector((0,0,z))-o.location).to_track_quat('-Z','Y').to_euler()
s.world=b.data.worlds.new('Sky');s.world.color=(.56,.67,.78)
for p,e,size,col in [((-4,-5,9),1250,5,(1,.84,.65)),((3,4,7),950,4,(1,.94,.73))]:
 b.ops.object.light_add(type='AREA',location=p);o=b.context.object;o.data.energy=e;o.data.size=size;o.data.color=col;aim(o,1)
b.ops.object.camera_add(location=(6,-16,8.4));s.camera=o=b.context.object;aim(o,1.52);o.data.type='ORTHO';o.data.ortho_scale=10.8
s.render.engine='CYCLES';s.cycles.samples=20;s.cycles.use_denoising=True;s.render.resolution_x=1440;s.render.resolution_y=1200;s.render.resolution_percentage=100;s.view_settings.look='AgX - Medium High Contrast'
p=Path(__file__).resolve();s.render.filepath=str(p.with_suffix('.png'));b.context.preferences.filepaths.save_version=0
b.ops.wm.save_as_mainfile(filepath=str(p.with_suffix('.blend')));b.ops.render.render(write_still=True)
