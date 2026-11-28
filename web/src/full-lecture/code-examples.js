const examples={
  "perceptron": [
    "perceptron.py",
    "X=[(1,0,0),(1,0,1),(1,1,0),(1,1,1),(0,0,1),(0,1,0),(0,1,1),(0,0,0)]\ny=[1 if sum(x)>=2 else -1 for x in X]\nw=[0.0]*3\nb,eta=0,.1\nfor epoch in range(6):\n    for x,t in zip(X,y):\n        pred=1 if sum(a*v for a,v in zip(w,x))+b>=-1e-10 else -1\n        e=t-pred\n        w=[a+eta*e*v for a,v in zip(w,x)]\n        b+=eta*e\n    print(epoch+1,w,b)\n"
  ],
  "xor": [
    "xor.py",
    "from math import cos,sin,radians\nfor x1,x2 in [(0,0),(0,1),(1,0),(1,1)]:\n    pred=1 if cos(radians(45))*x1+sin(radians(45))*x2-.7>=0 else -1\n    print(x1,x2,1 if x1!=x2 else -1,pred)\n"
  ],
  "xor-network": [
    "xor_mlp.py",
    "for x1,x2 in [(0,0),(0,1),(1,0),(1,1)]:\n    h1=max(0,x1+x2)\n    h2=max(0,x1+x2-1)\n    print(x1,x2,h1,h2,1 if h1-2*h2>=.5 else -1)\n"
  ],
  "network": [
    "forward.py",
    "from math import exp\nsig=lambda z:1/(1+exp(-z))\nx,w1,w2=.8,.7,1.2\nh=sig(w1*x-.2)\nprint(h,sig(w2*h+.1))\n"
  ],
  "activation": [
    "activations.py",
    "from math import exp,tanh\nfor z in [-5,-2,-1,0,1,2,5]:\n    s=1/(1+exp(-z))\n    print(z,s,s*(1-s),max(0,z),z*s)\n"
  ],
  "backprop": [
    "backprop.py",
    "from math import exp\nsig=lambda z:1/(1+exp(-z))\nx,y,w1,w2=.8,1,.7,1.2\nloss=lambda a,b:.5*(sig(b*sig(a*x-.2)+.1)-y)**2\nh=sig(w1*x-.2)\np=sig(w2*h+.1)\ng=(p-y)*p*(1-p)\ngrad=g*w2*h*(1-h)*x\neps=1e-5\nprint(\"analytic\",grad)\nprint(\"numeric\",(loss(w1+eps,w2)-loss(w1-eps,w2))/(2*eps))\nprint(\"loss\",loss(w1,w2),loss(w1-.5*grad,w2-.5*g*h))\n"
  ],
  "gradient": [
    "gradient.py",
    "w,eta=2.7,.15\nfor step in range(15):\n    print(step,w,(w-.3)**2+.1)\n    w-=eta*2*(w-.3)\n"
  ],
  "features": [
    "edges.py",
    "pixels=[[0,0,0,0],[0,1,1,0],[0,1,1,0],[0,0,0,0]]\nfor y,row in enumerate(pixels):\n    print([abs(v-(row[x-1] if x else 0))+abs(v-(pixels[y-1][x] if y else 0)) for x,v in enumerate(row)])\n"
  ],
  "architecture": [
    "parameters.py",
    "dims=[7,5,5,3]\nprint(sum((a+1)*b for a,b in zip(dims,dims[1:])))\n"
  ],
  "dropout": [
    "dropout.py",
    "import random\nrandom.seed(1)\np=.3\nx=[1.0]*10\nmask=[int(random.random()>=p) for _ in x]\nprint(mask,[v*m/(1-p) for v,m in zip(x,mask)])\n"
  ],
  "svm": [
    "margin.py",
    "from math import hypot\nX=[(-2,-1,-1),(-1,-1,-1),(1,.5,1),(2,1,1)]\nw,b=[1,1],0\nprint([y*(w[0]*a+w[1]*z+b)/hypot(*w) for a,z,y in X])\n"
  ],
  "soft-svm": [
    "hinge.py",
    "X=[(-2,-1,-1),(-1,-1,-1),(1,.5,1),(2,1,1),(1,1,-1)]\nw,b,C=[1,1],0,.3\nslack=[max(0,1-y*(w[0]*a+w[1]*z+b)) for a,z,y in X]\nprint(slack,.5*sum(v*v for v in w)+C*sum(slack))\n"
  ],
  "kernel-map": [
    "polynomial.py",
    "from math import sqrt\nx,z=(1,2),(3,4)\nphi=lambda v:(v[0]**2,sqrt(2)*v[0]*v[1],v[1]**2)\nprint(sum(a*b for a,b in zip(phi(x),phi(z))))\nprint(sum(a*b for a,b in zip(x,z))**2)\n"
  ],
  "kernel": [
    "rbf.py",
    "from math import exp\nx,z=(1,2),(3,4)\ngamma=.7\nprint(exp(-gamma*sum((a-b)**2 for a,b in zip(x,z))))\n"
  ],
  "bayes": [
    "bayes.py",
    "prior,likelihood,false_likelihood=.1,.8,.1\nprint(prior*likelihood/(prior*likelihood+(1-prior)*false_likelihood))\n"
  ],
  "loan": [
    "loan.py",
    "from math import exp,sqrt,pi\nfrom statistics import mean,variance\ndata=[(\"Yes\",\"Single\",125,\"No\"),(\"No\",\"Married\",100,\"No\"),(\"No\",\"Single\",70,\"No\"),(\"Yes\",\"Married\",120,\"No\"),(\"No\",\"Divorced\",95,\"Yes\"),(\"No\",\"Married\",60,\"No\"),(\"Yes\",\"Divorced\",220,\"No\"),(\"No\",\"Single\",85,\"Yes\"),(\"No\",\"Married\",75,\"No\"),(\"No\",\"Single\",90,\"Yes\")]\nalpha=0\nscores=[]\nfor y in [\"No\",\"Yes\"]:\n    rows=[r for r in data if r[-1]==y]\n    h=(sum(r[0]==\"No\" for r in rows)+alpha)/(len(rows)+2*alpha)\n    m=(sum(r[1]==\"Divorced\" for r in rows)+alpha)/(len(rows)+3*alpha)\n    mu,v=mean(r[2] for r in rows),variance(r[2] for r in rows)\n    d=exp(-(120-mu)**2/(2*v))/sqrt(2*pi*v)\n    scores.append(len(rows)/len(data)*h*m*d)\nprint(scores)\nprint([s/sum(scores) for s in scores] if sum(scores) else \"undefined\")\n"
  ],
  "density": [
    "density.py",
    "from statistics import mean,variance\nfrom math import exp,sqrt,pi\na=[125,100,70,120,60,220,75]\nmu,v=mean(a),variance(a)\nprint(mu,v,exp(-(120-mu)**2/(2*v))/sqrt(2*pi*v))\n"
  ],
  "bbn-health": [
    "inference.py",
    "yes=.45*.8*.85\nno=.55*.01*.2\nprint(yes,no,yes/(yes+no))\n"
  ],
  "ensemble": [
    "majority.py",
    "from math import comb\nN,p=25,.35\nprint(sum(comb(N,k)*p**k*(1-p)**(N-k) for k in range(N//2+1,N+1)))\n"
  ],
  "bootstrap": [
    "bootstrap.py",
    "import random\nrandom.seed(109)\nbag=[random.randrange(1,11) for _ in range(10)]\nprint(bag,len(set(bag)),sorted(set(range(1,11))-set(bag)))\nprint(1-(1-1/10)**10)\n"
  ],
  "bagging": [
    "bagging.py",
    "stumps=[(.35,1,-1),(.7,1,1),(.35,1,-1),(.3,1,-1),(.35,1,-1),(.75,-1,1),(.75,-1,1),(.75,-1,1),(.75,-1,1),(.05,1,1)]\nfor j in range(1,11):\n    x=j/10\n    votes=[l if x<=t else r for t,l,r in stumps]\n    z=sum(votes)\n    print(x,z,(z>0)-(z<0))\n"
  ],
  "boost": [
    "adaboost.py",
    "from math import exp,log\nX=[j/10 for j in range(1,11)]\ny=[1 if j<3 or j>=7 else -1 for j in range(10)]\nw=[.1]*10\nfor epoch in range(3):\n    candidates=[]\n    for k in range(11):\n        for l in [-1,1]:\n            for r in [-1,1]:\n                pred=[l if x<=.05+.1*k else r for x in X]\n                e=sum(v for v,a,b in zip(w,pred,y) if a!=b)\n                candidates.append((e,k,l,r,pred))\n    e,k,l,r,h=min(candidates,key=lambda a:a[0])\n    if e>=.5: break\n    alpha=.5*log((1-max(e,1e-9))/max(e,1e-9))\n    w=[v*exp(-alpha*a*b) for v,a,b in zip(w,y,h)]\n    total=sum(w)\n    w=[v/total for v in w]\n    print(epoch+1,e,alpha,w)\n"
  ],
  "confusion": [
    "metrics.py",
    "tp,fn,fp,tn=10,0,10,980\ndef div(a,b): return a/b if b else None\nprint(\"accuracy\",div(tp+tn,tp+fn+fp+tn))\nprint(\"precision\",div(tp,tp+fp))\nprint(\"recall\",div(tp,tp+fn))\nprint(\"F1\",div(2*tp,2*tp+fp+fn))\n"
  ],
  "roc": [
    "roc.py",
    "data=[(.25,1),(.43,0),(.53,1),(.76,0),(.85,0),(.85,0),(.85,1),(.87,0),(.93,1),(.95,1)]\npoints=[(0.,0.)]\nfor t in sorted(set(s for s,y in data),reverse=True):\n    tp=sum(s>=t and y==1 for s,y in data)\n    fp=sum(s>=t and y==0 for s,y in data)\n    points.append((fp/5,tp/5))\n    print(t,tp,fp)\nprint(sum((b[0]-a[0])*(a[1]+b[1])/2 for a,b in zip(points,points[1:])))\n"
  ],
  "cost": [
    "cost.py",
    "models={\"M1\":(150,50,50,250),\"M2\":(160,70,10,260)}\ncost=(-1,100,1,0)\nfor name,m in models.items():\n    tp,fn,fp,tn=m\n    print(name,(tp+tn)/sum(m),sum(a*b for a,b in zip(m,cost)))\n"
  ],
  "sampling": [
    "interpolate.py",
    "import random\nrandom.seed(9)\na,b=(.5,.1),(1.1,.7)\nfor _ in range(5):\n    r=random.random()\n    print(tuple(x+r*(y-x) for x,y in zip(a,b)))\n"
  ]
};
export function sampleFor(plan){const alias={"svm-compare":"svm",regularization:"gradient","xor-bayes":"xor",imbalance:"confusion","roc-compare":"roc","tree-score":"roc","animal-bayes":"bayes",bbn:"bayes",confound:"bayes","ensemble-flow":"ensemble"};const s=examples[alias[plan.scene]||plan.scene];return s?{file:s[0],code:s[1],challenge:"教学补充代码：修改参数，观察计算结果并与本页交互比较。"}:null}
