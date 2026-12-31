// Offline light baker for static surfaces. No C++ or ray tests on the phone.
#include <algorithm>
#include <cmath>
#include <iostream>
#include <vector>
#include <fstream>
using namespace std;
struct V{
 float x,y,z;
 V operator+(V a)const{return {x+a.x,y+a.y,z+a.z};}
 V operator-(V a)const{return {x-a.x,y-a.y,z-a.z};}
 V operator*(float f)const{return {x*f,y*f,z*f};}
 V operator*(V a)const{return {x*a.x,y*a.y,z*a.z};}
 float dot(V a)const{return x*a.x+y*a.y+z*a.z;}
 V cross(V a)const{return {y*a.z-z*a.y,z*a.x-x*a.z,x*a.y-y*a.x};}
 float len()const{return sqrt(dot(*this));}
 V unit()const{return *this*(1/max(len(),1e-9f));}
 float operator[](int i)const{return i==0?x:i==1?y:z;}
};
istream& operator>>(istream& s,V& v){return s>>v.x>>v.y>>v.z;}
struct Tri{
 V a,u,v,c;
 bool hit(V p,V d,float range)const{
  V h=d.cross(v);float det=u.dot(h); if(fabs(det)<.0000001f)return false;
  V s=p-a;float k=s.dot(h)/det;if(k<0||k>1)return false;
  V q=s.cross(u);float j=d.dot(q)/det;if(j<0||k+j>1)return false;
  float t=v.dot(q)/det;return t>.003f&&t<range;
 }
};
vector<Tri> tris;
struct Node{
 V lo={1e4,1e4,1e4},hi={-1e4,-1e4,-1e4};
 int begin,end;Node *l=nullptr,*r=nullptr;
 void put(V a){lo={min(lo.x,a.x),min(lo.y,a.y),min(lo.z,a.z)};hi={max(hi.x,a.x),max(hi.y,a.y),max(hi.z,a.z)};}
 Node(int b,int e):begin(b),end(e){
  for(int i=b;i<e;i++){auto &t=tris[i];put(t.a);put(t.a+t.u);put(t.a+t.v);}
  if(e-b<7)return;
  auto dd=hi-lo;int dim=(dd.x>dd.y?0:1);dim=dd.z>dd[dim]?2:dim;
  int m=(b+e)/2;
  nth_element(tris.begin()+b,tris.begin()+m,tris.begin()+e,[&](auto&a,auto&b){return a.c[dim]<b.c[dim];});
  l=new Node(b,m);r=new Node(m,e);
 }
 bool hit(V p,V d,V inv,float range)const{
  V a=(lo-p)*inv,b=(hi-p)*inv;
  if(max(max(min(a.x,b.x),min(a.y,b.y)),max(.002f,min(a.z,b.z)))>min(min(max(a.x,b.x),max(a.y,b.y)),min(range,max(a.z,b.z)))+.0001f)return false;
  if(l)return l->hit(p,d,inv,range)||r->hit(p,d,inv,range);
  for(int i=begin;i<end;i++)if(tris[i].hit(p,d,range))return true;
  return false;
 }
}*rooms,*shell;
// The exterior passes through the rooms, so only outdoor surfaces fall in its shade.
bool blocked(V p,V d,float dist,bool outdoors){
 V inv={1/(d.x+1e-12f),1/(d.y+1e-12f),1/(d.z+1e-12f)};
 return rooms->hit(p,d,inv,dist)||(outdoors&&shell->hit(p,d,inv,dist));
}
struct Face{int g,door,x,y,w,h;V a,b,c,d;int mat;};
struct Light{V p,c;float r;};
int main(int argc, char**argv){
 int n,N,L;cin>>n>>N>>L;
 vector<Light> ls(L);for(auto &l:ls)cin>>l.p>>l.c>>l.r;
 vector<Face> fs(N);
 for(auto &f:fs){
  cin>>f.g>>f.door>>f.x>>f.y>>f.w>>f.h>>f.a>>f.b>>f.c>>f.d>>f.mat;
 }
 auto solid=[&](bool outdoors){
  int first=tris.size();
  for(auto &f:fs){
   if((f.g==2)!=outdoors||f.door||f.mat>=16||f.w==0)continue;
   auto tri=[&](V a,V b,V c){if((b-a).cross(c-a).len()>.0003)tris.push_back({a,b-a,c-a,(a+b+c)*(1/3.f)});};
   tri(f.a,f.b,f.c);tri(f.a,f.c,f.d);
  }
  return new Node(first,tris.size());
 };
 rooms=solid(false);shell=solid(true);
 vector<unsigned char> pix(n*n*3,102);
 V hemi[16],samples[5]={{.08,.064,.065},{-.096,.053,-.045},{.074,-.052,-.067},{-.039,-.045,.096},{0,.006,.002}};
 for(int i=0;i<16;i++){
  float a=i*2.399963f,k=(i+.5f)/16;hemi[i]={sqrt(k)*cos(a),sqrt(k)*sin(a),sqrt(1-k)};
 }
 #pragma omp parallel for schedule(dynamic,8)
 for(int fidx=0;fidx<N;fidx++){
  auto&f=fs[fidx];if(!f.w)continue;
  V e=(f.b-f.a).unit(),norm=e.cross(f.d-f.a).unit(),v=norm.cross(e);
  if(norm.len()<.1f) norm={0,1,0};
  V dirs[16];for(int i=0;i<16;i++)dirs[i]=e*hemi[i].x+v*hemi[i].y+norm*hemi[i].z;
  int nr=f.w*f.h>15?12:5;
  for(int j=0;j<f.h;j++)for(int i=0;i<f.w;i++){
    float u=f.w==1?.5f:(.21f+i)/(f.w-.58f),w=f.h==1?.5f:(.21f+j)/(f.h-.58f);
    // The same two triangles the page draws, so light lands where it was sampled.
    V p=(u>w?f.a+(f.b-f.a)*u+(f.c-f.b)*w:f.a+(f.c-f.d)*u+(f.d-f.a)*w)+norm*.012f;
    int hit=0;
    for(int k=0;k<nr;k++)if(blocked(p,dirs[(k*7)%16],k%2?.39f:1.03f,f.g==2))hit++;
    float occ=1-.54f*hit/nr;
    V col;
    if(f.g==2){
     col=V{.46,.545,.73}*(.92f+norm.y*.20f);
     V dir=V{-.56,.39,.63}.unit();
     if(norm.dot(dir)>0&&!blocked(p,dir,14,true))col=col+V{.29,.198,.125}*(norm.dot(dir));
    }else col=(f.g?V{.403,.431,.472}:V{.553,.475,.435})*(.938f+norm.y*.087f);
    V add={};
    for(auto& l:ls){
     V d=l.p-p;float ds=d.dot(d);if(ds>l.r*l.r)continue;
     float dist=sqrt(ds)+.001f;float cosine=norm.dot(d)*(1/dist);
     if(cosine<=0)continue;
     float e1=pow(max(0.f,1-ds/(l.r*l.r)),1.64f)*(1.85f/(1.04f+ds))*(.22f+.78f*cosine);
     if(e1<.009f)continue;
     int rays=e1>.026f?4:1,vis=0;
     for(int k=0;k<rays;k++){
       V test=d+samples[k];if(!blocked(p,test.unit(),test.len()-.015f,f.g==2))vis++;
     }
     add=add+l.c*(e1*(.081f+.919f*vis/rays));
    }
    col=col*occ+add*(.58f+occ*.42f);
    for(int k=0;k<3;k++){
      float s=col[k];if(s>1.14)s=1.14+.92*(1-exp(-(s-1.14)/1.06));
      pix[((f.y+j)*n+f.x+i)*3+k]=min(255,(int)(s*118+.5f));
    }
  }
  for(int y=-1;y<=f.h;y++)for(int x=-1;x<=f.w;x++)if(y==-1||x==-1||x==f.w||y==f.h){
    int a=(f.y+y)*n+f.x+x,b=(f.y+clamp(y,0,f.h-1))*n+f.x+clamp(x,0,f.w-1);
    for(int j=0;j<3;j++)pix[3*a+j]=pix[3*b+j];
  }
 }
 ofstream(argv[1],ios::binary).write((char*)pix.data(),pix.size());
}
