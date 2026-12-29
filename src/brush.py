import math,re
from shapely.geometry import Polygon,Point
from shapely.ops import unary_union
SK=.2;XS=1.2
WORD='''M-8,-24 C-3,-33 2,-45 8,-45 C13,-45 11,-37 10.5,-30 C10,-20 10,-10 9.5,0
C10,-16 20,-45 33,-45 C42,-45 41,-34 40,-26 C39,-15 37,0 47,0 C55,0 61,-9 69,-14
C80,-20 92,-28 92,-37 C92,-43 88,-46 83,-46 C73,-46 67,-33 67,-21 C67,-8 73,0 83,0 C94,0 102,-10 108,-22
C116,-38 123,-62 125,-78 C124,-60 120,-32 120,-16 C120,-6 124,0 131,0 C141,0 148,-12 153,-24
C156,-33 160,-45 165,-45 C171,-45 171,-37 172,-28 C173,-16 174,0 179,0 C186,0 199,-24 201,-44
C203,-33 212,-22 230,-22 C243,-22 256,-29 256,-37 C256,-43 252,-46 247,-46 C237,-46 231,-33 231,-21 C231,-8 237,0 247,0 C258,0 267,-10 273,-24
C276,-32 279,-40 281,-46 C280,-36 276,-24 276,-14 C276,-5 280,0 287,0 C298,0 310,-20 314,-46 C313,-34 309,-24 309,-13 C309,-4 313,0 320,0 C330,0 339,-9 349,-24'''
BAR='M100,-47 C110,-53 118,-50 127,-50 C136,-50 143,-53 152,-56'
def samp(p):
    n=[float(x) for x in re.findall(r'-?\d+\.?\d*',p)];P=[(x*XS,y) for x,y in zip(n[::2],n[1::2])];o=[P[0]]
    for i in range(1,len(P)-2,3):
        a,b,c,d=P[i-1:i+3]
        for k in range(1,81):
            t=k/80;u=1-t;o.append(tuple(u**3*a[j]+3*u*u*t*b[j]+3*u*t*t*c[j]+t**3*d[j] for j in(0,1)))
    o=[(x-y*SK,y) for x,y in o];s=[0]
    for i in range(1,len(o)):s.append(s[-1]+math.dist(o[i-1],o[i]))
    L=s[-1];N=int(L/.8);r=[];j=0
    for k in range(N+1):
        t=L*k/N
        while j<len(s)-2 and s[j+1]<t:j+=1
        f=(t-s[j])/((s[j+1]-s[j]) or 1);r.append(tuple(o[j][q]+(o[j+1][q]-o[j][q])*f for q in(0,1)))
    return r,L
def widths(c,lo,hi,ta,tb,sg,thin=None):
    N=len(c);w=[]
    for i in range(N):
        a,b=c[max(0,i-4)],c[min(N-1,i+4)];k=max(0,min(1,(math.sin(math.atan2(b[1]-a[1],b[0]-a[0]))+.45)/1.42));w.append(lo+(hi-lo)*k*k*(3-2*k)*(0 if thin and thin(*c[i],b[0]-a[0]) else 1))
    G=[math.exp(-(d/sg)**2/2) for d in range(-3*int(sg),3*int(sg)+1)];m=3*int(sg);w=[sum(G[d+m]*w[max(0,min(N-1,i+d))] for d in range(-m,m+1))/sum(G) for i in range(N)]
    e=lambda x:x*x*(3-2*x) if x<1 else 1
    return [v*(.62+.38*e(i*.8/ta))*(.3+.7*e((N-1-i)*.8/tb)) for i,v in enumerate(w)]
def shape(c,w):
    S=[]
    for i in range(len(c)-1):S.append(unary_union([Point(c[i]).buffer(w[i]/2,40),Point(c[i+1]).buffer(w[i+1]/2,40)]).convex_hull)
    u=unary_union(S).buffer(-1.2,40).buffer(3.8,40).buffer(-2.6,40).simplify(.012);G=u.geoms if u.geom_type=='MultiPolygon' else [u];f=lambda r:'M'+'L'.join(f'{x:.2f} {y:.2f}' for x,y in list(r.coords)[:-1])+'z'
    return ''.join(f(g.exterior)+''.join(f(h) for h in g.interiors) for g in G)
line=lambda c:'M'+'L'.join(f'{x:.1f} {y:.1f}' for x,y in c[::3]+[c[-1]])
c1,l1=samp(WORD);c2,l2=samp(BAR);w1=widths(c1,6.8,17,16,34,9,lambda x,y,dx:211*XS<x<236*XS and -44<y<-20 and dx>.35);w2=widths(c2,9.5,10.5,10,22,6)
VB=(-20,-100,470,122)
def data(c,w):
    k=list(range(0,len(c),3));k+=[len(c)-1] if k[-1]!=len(c)-1 else [];return '['+','.join(f'{c[i][0]:.1f},{c[i][1]:.1f},{w[i]:.1f}' for i in k)+']'
if __name__=='__main__':
    open('w.svg','w').write(f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="{VB[0]} {VB[1]} {VB[2]} {VB[3]}" width="1410"><rect x="-20" y="-100" width="470" height="122" fill="#eef8f4"/><g fill="#20262b"><path fill-rule="evenodd" d="{shape(c1,w1)}"/><path d="{shape(c2,w2)}"/></g></svg>');print(l1,len(data(c1,w1)))
