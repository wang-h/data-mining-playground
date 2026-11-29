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
const annPageExamples={
  "30": [
    "weight_update.py",
    "x=[1,-.5]\ny,pred,eta=1,-1,.2\nw=[pred*.15*v for v in x]\ne=y-pred\nnew=[a+eta*e*v for a,v in zip(w,x)]\nold_z=sum(a*v for a,v in zip(w,x))\nnew_z=sum(a*v for a,v in zip(new,x))\nprint(\"old\",w,\"new\",new)\nprint(\"score\",old_z,new_z,\"delta\",new_z-old_z)\nprint(\"identity\",eta*e*sum(v*v for v in x))\n"
  ],
  "32": [
    "plane.py",
    "from itertools import product\nw=[.4,.4,.2]\nb=-.5\nfor x in product([0,1],repeat=3):\n    y=1 if sum(x)>=2 else -1\n    z=sum(a*v for a,v in zip(w,x))+b\n    print(x,y,1 if z>=0 else -1,z)\n"
  ],
  "34": [
    "mlp_forward.py",
    "from math import exp\nsig=lambda z:1/(1+exp(-z))\nx=[1,.5,0,.8,.2]\nW=[[.2,.8,-.5,.4,.6],[-.3,.1,.9,.7,-.2],[.8,-.5,.3,.1,.4]]\nb=[.1,-.2,.05]\nh=[sig(sum(a*v for a,v in zip(w,x))+c) for w,c in zip(W,b)]\nprint(\"hidden\",h)\nprint(\"output\",sig(sum(a*v for a,v in zip([.7,-.4,.8],h))+.1))\n"
  ],
  "36": [
    "pixel_edges.py",
    "# Finite differences, not learned CNN features.\nimage=[[int((x-5.5)**2+(y-5.5)**2<29 and not (y==4 and x in (3,8) or y==8 and 3<=x<=8)) for x in range(12)] for y in range(12)]\nfor y,row in enumerate(image):\n    print(\"\".join(\"#\" if abs(v-(row[x-1] if x else 0))+abs(v-(image[y-1][x] if y else 0)) else \".\" for x,v in enumerate(row)))\n"
  ],
  "38": [
    "activation_choices.py",
    "from math import exp,tanh,pi,sqrt,log1p\nsig=lambda x:1/(1+exp(-x))\nfor x in [-4,-2,-1,0,1,2,4]:\n    silu=x*sig(x)\n    gelu=.5*x*(1+tanh(sqrt(2/pi)*(x+.044715*x**3)))\n    mish=x*tanh(log1p(exp(x)))\n    print(x,max(0,x),silu,gelu,mish)\n"
  ],
  "39": [
    "hidden_error.py",
    "from math import exp\nsig=lambda z:1/(1+exp(-z))\nx,w1,b1,w2,b2,y=.8,.7,-.2,1.2,.1,1\nh=sig(w1*x+b1)\npred=sig(w2*h+b2)\nprint(\"output error\",y-pred)\nprint(\"hidden upstream gradient\",(pred-y)*pred*(1-pred)*w2)\n"
  ],
  "40": [
    "gradient_w_b.py",
    "data=[(0,.2),(1,1),(2,1.8)]\nw,b,eta=-.6,1.2,.1\nfor step in range(15):\n    errors=[w*x+b-y for x,y in data]\n    print(step,w,b,sum(e*e for e in errors))\n    gw=2*sum(x*e for (x,y),e in zip(data,errors))\n    gb=2*sum(errors)\n    w-=eta*gw\n    b-=eta*gb\n"
  ],
  "41": [
    "sum_gradients.py",
    "from math import exp\nsig=lambda z:1/(1+exp(-z))\nw1,b1,w2,b2=.7,-.2,1.2,.1\ndata=[(.2,0),(.8,1),(1.4,1),(1.8,0)]\ngrads=[]\nfor x,y in data:\n    h=sig(w1*x+b1)\n    pred=sig(w2*h+b2)\n    g=2*(pred-y)*pred*(1-pred)*w2*h*(1-h)*x\n    grads.append(g)\n    print(x,y,(pred-y)**2,g)\nprint(\"total gradient\",sum(grads))\n"
  ],
  "42": [
    "chain_rule.py",
    "from math import exp\nsig=lambda z:1/(1+exp(-z))\nx,w1,w2=.8,.7,1.2\nh=sig(w1*x-.2)\np=sig(w2*h+.1)\nupstream=(p-1)*p*(1-p)*w2\nlocal=h*(1-h)\nprint(upstream,local,x)\nprint(upstream*local*x)\n"
  ],
  "43": [
    "hidden_activation.py",
    "from math import exp\nh_prev=[.2,.8,.6]\nw=[.6,-.4,.5]\nb=.1\ncontributions=[a*v for a,v in zip(h_prev,w)]\nz=sum(contributions)+b\nprint(contributions,z,1/(1+exp(-z)))\n"
  ],
  "44": [
    "sigmoid_derivative.py",
    "from math import exp\nz,depth=0,4\nh=1/(1+exp(-z))\ndirect=exp(-z)/(1+exp(-z))**2\nsimplified=h*(1-h)\nprint(direct,simplified)\nfor layer in range(1,depth+1):\n    print(layer,simplified**layer)\n"
  ],
  "45": [
    "gradient_check.py",
    "from math import exp\nsig=lambda z:1/(1+exp(-z))\nx,y,w1,w2,b1,b2=.8,1,.7,1.2,-.2,.1\ndef loss(w1,w2,b1,b2):\n    return .5*(sig(w2*sig(w1*x+b1)+b2)-y)**2\nh=sig(w1*x+b1)\np=sig(w2*h+b2)\nd2=(p-y)*p*(1-p)\nd1=d2*w2*h*(1-h)\ne=1e-5\nprint(\"analytic\",d1*x)\nprint(\"numeric\",(loss(w1+e,w2,b1,b2)-loss(w1-e,w2,b1,b2))/(2*e))\nprint(\"before/after\",loss(w1,w2,b1,b2),loss(w1-.5*d1*x,w2-.5*d2*h,b1-.5*d1,b2-.5*d2))\n"
  ],
  "46": [
    "architecture.py",
    "numeric,k,embedding,depth,width,classes=3,4,False,2,5,3\ndims=[numeric+(2 if embedding else k)]+[width]*depth+[1 if classes==2 else classes]\nparams=sum((a+1)*b for a,b in zip(dims,dims[1:]))+(2*k if embedding else 0)\nprint(dims,params)\n"
  ],
  "47": [
    "ann_properties.py",
    "from math import exp\nx=[.9,.2,.9]\nw=[.8,.4,.2]\nprint(\"redundant contribution\",x[2]*w[2])\nprint(\"prediction\",1/(1+exp(-(sum(a*v for a,v in zip(x,w))-.3))))\n# Missing input needs preprocessing or a model designed for masks.\n"
  ],
  "48": [
    "depth.py",
    "depth=3\ndims=[8]+[5]*depth+[2]\nprint(\"layers\",dims)\nprint(\"parameters\",sum((a+1)*b for a,b in zip(dims,dims[1:])))\n"
  ],
  "49": [
    "nonconvex.py",
    "w,eta=-2.1,.1\ndef loss(x): return .12*x**4-.8*x*x+.25*x+1.6\ndef grad(x): return .48*x**3-1.6*x+.25\nfor step in range(20):\n    print(step,w,loss(w))\n    w-=eta*grad(w)\n"
  ],
  "50": [
    "transfer_dropout.py",
    "import random\ntarget=1.1\nfor label,w in [(\"pretrained\",1.),(\"random\",-.6)]:\n    for _ in range(4):\n        w-=.2*2*(w-target)\n    print(label,w,(w-target)**2)\nrandom.seed(1)\np=.3\nmask=[int(random.random()>=p) for _ in range(10)]\nprint(\"train\", [v/(1-p) for v in mask])\nprint(\"eval\", [1.]*10)\n"
  ]
};
const chapterPageExamples={
  "59": [
    "normalized_margin.py",
    "from math import hypot\nw,b=[1.,1.],0.\ndata=[(-2,-1,-1),(-1,-1,-1),(1,.5,1),(2,1,1)]\nm=min(y*(w[0]*x+w[1]*z+b) for x,z,y in data)\nw,b=[v/m for v in w],b/m\nprint(\"d\",1/hypot(*w),\"margin\",2/hypot(*w))\n"
  ],
  "64": [
    "support_vectors.py",
    "data=[(.3858,.4687,1,65.5261),(.4871,.611,-1,65.5261),(.9218,.4103,-1,0),(.7382,.8936,-1,0),(.1763,.0579,1,0),(.4057,.3529,1,0),(.9355,.8132,-1,0),(.2146,.0099,1,0)]\nw=[sum(row[j]*row[2]*row[3] for row in data) for j in [0,1]]\nprint(w)\n# Rounded source coordinates imply small differences from the printed boundary.\n"
  ],
  "69": [
    "radial_mapping.py",
    "from math import hypot\nx1,x2,r=.65,.55,.2\nphi1,phi2=x1*x1-x1,x2*x2-x2\nprint(hypot(x1-.5,x2-.5)>r)\nprint(phi1+phi2>r*r-.5)\n"
  ],
  "70": [
    "kernel_identity.py",
    "from math import sqrt\ndef phi(x):\n    a,b=x\n    return a*a,b*b,sqrt(2)*a*b,sqrt(2)*a,sqrt(2)*b,1\nx,z=(.5,1),(1.5,-.5)\nprint(sum(a*b for a,b in zip(phi(x),phi(z))))\nprint((sum(a*b for a,b in zip(x,z))+1)**2)\n"
  ],
  "73": [
    "kernel_psd.py",
    "from math import exp\nx=[-1,0,1]; q=[1,0,-1]\nfor kernel in [lambda a,b:exp(-.7*(a-b)**2),lambda a,b:-a*b]:\n    K=[[kernel(a,b) for b in x] for a in x]\n    print(K,sum(q[i]*q[j]*K[i][j] for i in range(3) for j in range(3)))\n"
  ],
  "92": [
    "smoothing.py",
    "n,nc,v,m,p=7,0,3,3,1/3\nprint(\"frequency\",nc/n)\nprint(\"Laplace\",(nc+1)/(n+v))\nprint(\"m estimate\",(nc+m*p)/(n+m))\n"
  ],
  "100": [
    "cpt_marginal.py",
    "# Original slide 100: CP has two parents HD and Hb.\np_hb=.2  # given D=healthy\np_cp_hd=.8*p_hb+.6*(1-p_hb)\np_cp_no_hd=.4*p_hb+.1*(1-p_hb)\nprint(p_cp_hd,p_cp_no_hd)\n# Slide 101 separately provides different simplified likelihoods.\n"
  ],
  "109": [
    "bootstrap_original.py",
    "bag=[7,8,10,8,2,5,10,10,5,9]\nseen=[]\nfor x in bag:\n    seen.append(x)\n    print(seen, len(set(seen)), sorted(set(range(1,11))-set(seen)))\nprint(\"expected inclusion\",1-.9**10)\n"
  ],
  "110": [
    "bagging_train.py",
    "import random\nrng=random.Random(110)\ndata=[(i/10,1 if i<=3 or i>=8 else -1) for i in range(1,11)]\nmodels=[]\nfor j in range(5):\n    bag=rng.choices(data,k=len(data))\n    candidates=[(sum((l if x<=t else r)!=y for x,y in bag),t,l,r) for t in [i/10+.05 for i in range(11)] for l in [-1,1] for r in [-1,1]]\n    err,t,l,r=min(candidates)\n    models.append((t,l,r))\n    print(j+1,err,t,l,r)\nprint(\"vote\",sum(l if .5<=t else r for t,l,r in models))\n"
  ],
  "119": [
    "hard_sample.py",
    "bags=[[7,3,2,8,7,9,4,10,6,3],[5,4,9,4,2,5,1,7,4,2],[4,4,8,10,4,5,4,6,3,4]]\nfor j,bag in enumerate(bags):\n    print(j+1,bag.count(4))\n"
  ],
  "120": [
    "weak_importance.py",
    "from math import log\nepsilon=.3\nalpha=.5*log((1-epsilon)/epsilon)\nprint(alpha)\n"
  ],
  "121": [
    "weight_update.py",
    "from math import log,exp\ne=.3\na=.5*log((1-e)/e)\ncorrect,wrong=(1-e)*exp(-a),e*exp(a)\nz=correct+wrong\nprint(a,z,correct/z,wrong/z)\n"
  ],
  "125": [
    "weighted_original.py",
    "# Exact original slide 125 rules and alpha values.\nmodels=[(.75,-1,1,1.738),(.05,1,1,2.7784),(.3,1,-1,4.1195)]\nfor j in range(1,11):\n    x=j/10\n    score=sum(a*(l if x<=t else r) for t,l,r,a in models)\n    print(x,round(score,4),1 if score>0 else -1 if score<0 else 0)\n"
  ],
  "135": [
    "base_rate.py",
    "for neg in [50,5000]:\n    tp,fn=40,10\n    fp,tn=round(.2*neg),round(.8*neg)\n    print(neg,(tp+tn)/(tp+fn+fp+tn),tp/(tp+fp),tp/(tp+fn))\n"
  ],
  "142": [
    "original_thresholds.py",
    "for a,(tp,fn,fp,tn) in [(.3,(948,298,209,645)),(.7,(1168,78,673,181))]:\n    print(a,tp/(tp+fn),fp/(fp+tn))\n"
  ],
  "146": [
    "roc_tied_scores.py",
    `# Slide 146: score and true label (1 = positive).
data = [(.25, 1), (.43, 0), (.53, 1), (.76, 0),
        (.85, 0), (.85, 0), (.85, 1), (.87, 0), (.93, 1), (.95, 1)]
thresholds = [1.0] + sorted({score for score, _ in data}, reverse=True)
positives = sum(label for _, label in data)
negatives = len(data) - positives
points = []
for t in thresholds:
    tp = sum(score >= t and label == 1 for score, label in data)
    fp = sum(score >= t and label == 0 for score, label in data)
    print(f"{t:.2f}: TP={tp}, FP={fp}, TN={negatives-fp}, FN={positives-tp}")
    points.append((fp / negatives, tp / positives))
auc = sum((x2 - x1) * (y1 + y2) / 2
          for (x1, y1), (x2, y2) in zip(points, points[1:]))
print(f"AUC = {auc:.3f}")
`
  ],
  "148": [
    "cost_matrix.py",
    "f=[150,50,50,250]\nC=[-1,100,1,0]\nterms=[a*b for a,b in zip(f,C)]\nprint(terms,sum(terms))\n"
  ]
};
export function sampleFor(plan){if([51,76,96,102,126,152].includes(plan.page))return null;const exact=chapterPageExamples[plan.page]||annPageExamples[plan.page];if(exact)return {file:exact[0],code:exact[1],challenge:"与本页计算过程对应的教学补充代码。修改参数，观察数值变化。"};const alias={"svm-compare":"svm",regularization:"gradient","xor-bayes":"xor",imbalance:"confusion","roc-compare":"roc","animal-bayes":"bayes",bbn:"bayes",confound:"bayes","ensemble-flow":"ensemble"};const s=examples[alias[plan.scene]||plan.scene];return s?{file:s[0],code:s[1],challenge:"教学补充代码：修改参数，观察计算结果并与本页交互比较。"}:null}
