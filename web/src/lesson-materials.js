export const lessonFormulas={
  "7": [
    [
      "距离计算",
      "<mrow><msub><mi>d</mi><mn>2</mn></msub><mrow><mo>(</mo><mrow><mi mathvariant=\"bold\">x</mi><mo>,</mo><mi mathvariant=\"bold\">y</mi></mrow><mo>)</mo></mrow><mo>=</mo><msqrt><mrow><munderover><mo>∑</mo><mrow><mi>i</mi><mo>=</mo><mn>1</mn></mrow><mi>d</mi></munderover><msup><mrow><mo>(</mo><mrow><msub><mi>x</mi><mi>i</mi></msub><mo>−</mo><msub><mi>y</mi><mi>i</mi></msub></mrow><mo>)</mo></mrow><mn>2</mn></msup></mrow></msqrt></mrow>"
    ],
    [
      "多数投票",
      "<mrow><mover accent=\"true\"><mi>y</mi><mo>ˆ</mo></mover><mo>=</mo><munder><mi>argmax</mi><mi>c</mi></munder><munder><mo>∑</mo><mrow><mi>i</mi><mo>∈</mo><msub><mi>N</mi><mi>k</mi></msub><mo>(</mo><mi>x</mi><mo>)</mo></mrow></munder><mn>1</mn><mrow><mo>(</mo><mrow><msub><mi>y</mi><mi>i</mi></msub><mo>=</mo><mi>c</mi></mrow><mo>)</mo></mrow></mrow>"
    ]
  ],
  "9": [
    [
      "多数投票",
      "<mrow><mover accent=\"true\"><mi>y</mi><mo>ˆ</mo></mover><mo>=</mo><munder><mi>argmax</mi><mi>c</mi></munder><munder><mo>∑</mo><mrow><mi>i</mi><mo>∈</mo><msub><mi>N</mi><mi>k</mi></msub><mo>(</mo><mi>x</mi><mo>)</mo></mrow></munder><mn>1</mn><mrow><mo>(</mo><mrow><msub><mi>y</mi><mi>i</mi></msub><mo>=</mo><mi>c</mi></mrow><mo>)</mo></mrow></mrow>"
    ]
  ],
  "10": [
    [
      "邻居投票",
      "<mrow><mover accent=\"true\"><mi>y</mi><mo>ˆ</mo></mover><mo>=</mo><munder><mi>argmax</mi><mi>c</mi></munder><munder><mo>∑</mo><mrow><mi>i</mi><mo>∈</mo><msub><mi>N</mi><mi>k</mi></msub><mo>(</mo><mi>x</mi><mo>)</mo></mrow></munder><mn>1</mn><mrow><mo>(</mo><mrow><msub><mi>y</mi><mi>i</mi></msub><mo>=</mo><mi>c</mi></mrow><mo>)</mo></mrow></mrow>"
    ]
  ],
  "11": [
    [
      "欧氏距离 L2",
      "<mrow><msub><mi>d</mi><mn>2</mn></msub><mrow><mo>(</mo><mrow><mi mathvariant=\"bold\">x</mi><mo>,</mo><mi mathvariant=\"bold\">y</mi></mrow><mo>)</mo></mrow><mo>=</mo><msqrt><mrow><munderover><mo>∑</mo><mrow><mi>i</mi><mo>=</mo><mn>1</mn></mrow><mi>d</mi></munderover><msup><mrow><mo>(</mo><mrow><msub><mi>x</mi><mi>i</mi></msub><mo>−</mo><msub><mi>y</mi><mi>i</mi></msub></mrow><mo>)</mo></mrow><mn>2</mn></msup></mrow></msqrt></mrow>"
    ],
    [
      "曼哈顿距离 L1",
      "<mrow><msub><mi>d</mi><mn>1</mn></msub><mrow><mo>(</mo><mrow><mi mathvariant=\"bold\">x</mi><mo>,</mo><mi mathvariant=\"bold\">y</mi></mrow><mo>)</mo></mrow><mo>=</mo><munderover><mo>∑</mo><mrow><mi>i</mi><mo>=</mo><mn>1</mn></mrow><mi>d</mi></munderover><mo>|</mo><mrow><msub><mi>x</mi><mi>i</mi></msub><mo>−</mo><msub><mi>y</mi><mi>i</mi></msub></mrow><mo>|</mo></mrow>"
    ]
  ],
  "12": [
    [
      "余弦相似度",
      "<mrow><mi>cos</mi><mrow><mo>(</mo><mi>θ</mi><mo>)</mo></mrow><mo>=</mo><mfrac><mrow><mi mathvariant=\"bold\">x</mi><mo>·</mo><mi mathvariant=\"bold\">y</mi></mrow><mrow><mrow><mo>‖</mo><mi mathvariant=\"bold\">x</mi><mo>‖</mo></mrow><mrow><mo>‖</mo><mi mathvariant=\"bold\">y</mi><mo>‖</mo></mrow></mrow></mfrac></mrow>"
    ]
  ],
  "13": [
    [
      "局部邻居投票",
      "<mrow><mover accent=\"true\"><mi>y</mi><mo>ˆ</mo></mover><mo>=</mo><munder><mi>argmax</mi><mi>c</mi></munder><munder><mo>∑</mo><mrow><mi>i</mi><mo>∈</mo><msub><mi>N</mi><mi>k</mi></msub><mo>(</mo><mi>x</mi><mo>)</mo></mrow></munder><mn>1</mn><mrow><mo>(</mo><mrow><msub><mi>y</mi><mi>i</mi></msub><mo>=</mo><mi>c</mi></mrow><mo>)</mo></mrow></mrow>"
    ]
  ],
  "15": [
    [
      "Z-score 标准化",
      "<mrow><mi>z</mi><mo>=</mo><mfrac><mrow><mi>x</mi><mo>−</mo><mi>μ</mi></mrow><mi>σ</mi></mfrac></mrow>"
    ],
    [
      "Min–Max 归一化",
      "<mrow><msup><mi>x</mi><mo>′</mo></msup><mo>=</mo><mfrac><mrow><mi>x</mi><mo>−</mo><msub><mi>x</mi><mi>min</mi></msub></mrow><mrow><msub><mi>x</mi><mi>max</mi></msub><mo>−</mo><msub><mi>x</mi><mi>min</mi></msub></mrow></mfrac></mrow>"
    ]
  ],
  "16": [
    [
      "Voronoi 单元",
      "<mrow><msub><mi>V</mi><mi>i</mi></msub><mo>=</mo><mo>{</mo><mi mathvariant=\"bold\">x</mi><mo>:</mo><mi>d</mi><mrow><mo>(</mo><mrow><mi mathvariant=\"bold\">x</mi><mo>,</mo><msub><mi mathvariant=\"bold\">p</mi><mi>i</mi></msub></mrow><mo>)</mo></mrow><mo>≤</mo><mi>d</mi><mrow><mo>(</mo><mrow><mi mathvariant=\"bold\">x</mi><mo>,</mo><msub><mi mathvariant=\"bold\">p</mi><mi>j</mi></msub></mrow><mo>)</mo></mrow><mo>∀</mo><mi>j</mi><mo>≠</mo><mi>i</mi><mo>}</mo></mrow>"
    ]
  ],
  "17": [
    [
      "共同观测特征集合 I",
      "<mrow><mi>d</mi><mrow><mo>(</mo><mrow><mi mathvariant=\"bold\">x</mi><mo>,</mo><mi mathvariant=\"bold\">y</mi></mrow><mo>)</mo></mrow><mo>=</mo><msqrt><mrow><munder><mo>∑</mo><mrow><mi>i</mi><mo>∈</mo><mi>I</mi></mrow></munder><msup><mrow><mo>(</mo><mrow><msub><mi>x</mi><mi>i</mi></msub><mo>−</mo><msub><mi>y</mi><mi>i</mi></msub></mrow><mo>)</mo></mrow><mn>2</mn></msup></mrow></msqrt></mrow>"
    ]
  ],
  "18": [
    [
      "加权距离",
      "<mrow><mi>d</mi><mo>=</mo><msqrt><mrow><munderover><mo>∑</mo><mrow><mi>i</mi><mo>=</mo><mn>1</mn></mrow><mi>d</mi></munderover><msub><mi>w</mi><mi>i</mi></msub><msup><mrow><mo>(</mo><mrow><msub><mi>x</mi><mi>i</mi></msub><mo>−</mo><msub><mi>y</mi><mi>i</mi></msub></mrow><mo>)</mo></mrow><mn>2</mn></msup></mrow></msqrt></mrow>"
    ],
    [
      "高维局部体积",
      "<mrow><msup><mi>r</mi><mi>d</mi></msup><mo>=</mo><mn>0.1</mn><mo>⇒</mo><mi>r</mi><mo>=</mo><msup><mn>0.1</mn><mfrac><mn>1</mn><mi>d</mi></mfrac></msup></mrow>"
    ]
  ],
  "19": [
    [
      "暴力搜索",
      "<mrow><mi>O</mi><mrow><mo>(</mo><mrow><mi>N</mi><mo>·</mo><mi>d</mi></mrow><mo>)</mo></mrow></mrow>"
    ],
    [
      "Float32 原始向量存储",
      "<mrow><mn>4</mn><mi>N</mi><mi>d</mi><mtext> bytes</mtext></mrow>"
    ]
  ],
  "22": [
    [
      "神经元",
      "<mrow><mover accent=\"true\"><mi>y</mi><mo>ˆ</mo></mover><mo>=</mo><mi>sign</mi><mrow><mo>(</mo><mrow><mn>0.3</mn><msub><mi>x</mi><mn>1</mn></msub><mo>+</mo><mn>0.3</mn><msub><mi>x</mi><mn>2</mn></msub><mo>+</mo><mn>0.3</mn><msub><mi>x</mi><mn>3</mn></msub><mo>−</mo><mn>0.4</mn></mrow><mo>)</mo></mrow></mrow>"
    ]
  ],
  "23": [
    [
      "线性得分",
      "<mrow><mi>z</mi><mo>=</mo><msup><mi mathvariant=\"bold\">w</mi><mi>T</mi></msup><mi mathvariant=\"bold\">x</mi><mo>+</mo><mi>b</mi></mrow>"
    ],
    [
      "偏置与阈值",
      "<mrow><mi>b</mi><mo>=</mo><mo>−</mo><mi>τ</mi></mrow>"
    ]
  ],
  "24": [
    [
      "硬阈值分类",
      "<mrow><mover accent=\"true\"><mi>y</mi><mo>ˆ</mo></mover><mo>=</mo><mo>{</mo><mtable columnalign=\"left left\"><mtr><mtd><mrow><mo>+</mo><mn>1</mn></mrow></mtd><mtd><mrow><mi>z</mi><mo>≥</mo><mn>0</mn></mrow></mtd></mtr><mtr><mtd><mrow><mo>−</mo><mn>1</mn></mrow></mtd><mtd><mrow><mi>z</mi><mo>&lt;</mo><mn>0</mn></mrow></mtd></mtr></mtable></mrow>"
    ]
  ],
  "25": [
    [
      "增广向量点积",
      "<mrow><msup><mi mathvariant=\"bold\">w</mi><mi>T</mi></msup><mi mathvariant=\"bold\">x</mi><mo>+</mo><mi>b</mi><mo>=</mo><mo>[</mo><mi>b</mi><mo>,</mo><msup><mi mathvariant=\"bold\">w</mi><mi>T</mi></msup><mo>]</mo><mo>[</mo><mn>1</mn><mo>;</mo><mi mathvariant=\"bold\">x</mi><mo>]</mo></mrow>"
    ]
  ],
  "26": [
    [
      "前向传播",
      "<mrow><mi>z</mi><mo>=</mo><msup><mi mathvariant=\"bold\">w</mi><mi>T</mi></msup><mi mathvariant=\"bold\">x</mi><mo>+</mo><mi>b</mi></mrow>"
    ],
    [
      "代入课件示例",
      "<mrow><mn>0.3</mn><mo>×</mo><mn>1</mn><mo>+</mo><mn>0.3</mn><mo>×</mo><mn>0</mn><mo>+</mo><mn>0.3</mn><mo>×</mo><mn>1</mn><mo>−</mo><mn>0.4</mn><mo>=</mo><mn>0.2</mn></mrow>"
    ]
  ],
  "27": [
    [
      "nn.Linear 的数学意义",
      "<mrow><mi>z</mi><mo>=</mo><msup><mi mathvariant=\"bold\">w</mi><mi>T</mi></msup><mi mathvariant=\"bold\">x</mi><mo>+</mo><mi>b</mi></mrow>"
    ]
  ],
  "28": [
    [
      "预测误差",
      "<mrow><mi>e</mi><mo>=</mo><mrow><mi>y</mi><mo>−</mo><mover accent=\"true\"><mi>y</mi><mo>ˆ</mo></mover></mrow></mrow>"
    ],
    [
      "权重更新",
      "<mrow><msup><mi mathvariant=\"bold\">w</mi><mo>′</mo></msup><mo>=</mo><mi mathvariant=\"bold\">w</mi><mo>+</mo><mi>η</mi><mrow><mo>(</mo><mrow><mi>y</mi><mo>−</mo><mover accent=\"true\"><mi>y</mi><mo>ˆ</mo></mover></mrow><mo>)</mo></mrow><mi mathvariant=\"bold\">x</mi></mrow>"
    ]
  ],
  "29": [
    [
      "线性得分",
      "<mrow><mi>z</mi><mo>=</mo><msup><mi mathvariant=\"bold\">w</mi><mi>T</mi></msup><mi mathvariant=\"bold\">x</mi><mo>+</mo><mi>b</mi></mrow>"
    ],
    [
      "误分类驱动学习",
      "<mrow><msup><mi mathvariant=\"bold\">w</mi><mo>′</mo></msup><mo>=</mo><mi mathvariant=\"bold\">w</mi><mo>+</mo><mi>η</mi><mrow><mo>(</mo><mrow><mi>y</mi><mo>−</mo><mover accent=\"true\"><mi>y</mi><mo>ˆ</mo></mover></mrow><mo>)</mo></mrow><mi mathvariant=\"bold\">x</mi></mrow>"
    ]
  ],
  "30": [
    [
      "权重更新",
      "<mrow><msup><mi mathvariant=\"bold\">w</mi><mo>′</mo></msup><mo>=</mo><mi mathvariant=\"bold\">w</mi><mo>+</mo><mi>η</mi><mrow><mo>(</mo><mrow><mi>y</mi><mo>−</mo><mover accent=\"true\"><mi>y</mi><mo>ˆ</mo></mover></mrow><mo>)</mo></mrow><mi mathvariant=\"bold\">x</mi></mrow>"
    ],
    [
      "偏置更新",
      "<mrow><msup><mi>b</mi><mo>′</mo></msup><mo>=</mo><mi>b</mi><mo>+</mo><mi>η</mi><mrow><mo>(</mo><mrow><mi>y</mi><mo>−</mo><mover accent=\"true\"><mi>y</mi><mo>ˆ</mo></mover></mrow><mo>)</mo></mrow></mrow>"
    ],
    [
      "当前样本得分变化",
      "<mrow><msup><mi>z</mi><mo>′</mo></msup><mo>=</mo><mi>z</mi><mo>+</mo><mi>η</mi><mi>e</mi><mrow><mo>(</mo><mrow><msup><mrow><mo>‖</mo><mi mathvariant=\"bold\">x</mi><mo>‖</mo></mrow><mn>2</mn></msup><mo>+</mo><mn>1</mn></mrow><mo>)</mo></mrow></mrow>"
    ]
  ]
};
export const lessonCode={
  "5": {
    "file": "recommendation.py",
    "code": "# 模拟商品共购次数\npurchases = [[1, 1, 1, 0], [1, 1, 0, 0],\n             [1, 1, 1, 0], [0, 0, 0, 1], [0, 0, 1, 1]]\nnames = [\"手机\", \"手机壳\", \"耳机\", \"显示器\"]\nitem = 0\nfor i, name in enumerate(names):\n    if i != item:\n        print(name, sum(r[item] and r[i] for r in purchases))\n",
    "challenge": "把 item 改为 3，观察共购推荐。"
  },
  "7": {
    "file": "knn.py",
    "code": "import numpy as np\nfrom collections import Counter\n\ndef knn(X, y, x, k=3):\n    distances = np.linalg.norm(X - x, axis=1)\n    neighbors = np.argsort(distances)[:k]\n    return Counter(y[neighbors]).most_common(1)[0][0]\n\nX = np.array([[0, 0], [1, 1], [2, 1], [5, 5], [6, 5]])\ny = np.array([\"A\", \"A\", \"A\", \"B\", \"B\"])\nprint(knn(X, y, np.array([4, 4]), k=3))\n",
    "focus": [
      5,
      6,
      7
    ],
    "preview": 7,
    "challenge": "修改 k 或查询点，比较分类结果。运行需加载 NumPy。"
  },
  "11": {
    "file": "distance.py",
    "code": "from math import dist\nx = (0, 0)\na, b = (3, 3), (5, 0)\n\ndef manhattan(x, y):\n    return sum(abs(i - j) for i, j in zip(x, y))\n\nfor name, point in [(\"A\", a), (\"B\", b)]:\n    print(name, dist(x, point), manhattan(x, point))\n",
    "focus": [
      6
    ],
    "challenge": "修改 A、B 的坐标，寻找距离排序逆转。"
  },
  "12": {
    "file": "cosine.py",
    "code": "from math import sqrt\n\ndef cosine(x, y):\n    dot = sum(a * b for a, b in zip(x, y))\n    nx = sqrt(sum(a * a for a in x))\n    ny = sqrt(sum(b * b for b in y))\n    return dot / (nx * ny) if nx and ny else None\n\nprint(cosine([1, 2, 3], [3, 6, 9]))\n",
    "challenge": "改变第二个向量的方向或长度。"
  },
  "15": {
    "file": "feature_scaling.py",
    "code": "from math import hypot\nx = (1.70, 65)\na, b = (1.71, 75), (1.85, 66)\n\nfor factor in (1, 100):\n    da = hypot((a[0] - x[0]) * factor, a[1] - x[1])\n    db = hypot((b[0] - x[0]) * factor, b[1] - x[1])\n    print(factor, round(da, 3), round(db, 3))\n",
    "challenge": "改变特征尺度，观察最近邻。"
  },
  "18": {
    "file": "redundant_features.py",
    "code": "from math import sqrt\nfor copies in range(6):\n    a = sqrt(10 + copies)\n    b = sqrt(9 + 9 * copies)\n    print(copies, \"A\" if a < b else \"B\")\n\nfor d in (1, 2, 10, 100, 1000):\n    print(d, 0.1 ** (1 / d))\n",
    "challenge": "改变重复特征数量，观察分类结果。"
  },
  "19": {
    "file": "vector_cost.py",
    "code": "n = 100_000_000\nd = 1024\ncomparisons = n * d\nstorage_gb = n * d * 4 / 1e9\n\nprint(\"Components:\", comparisons)\nprint(\"Float32 GB:\", storage_gb)\n",
    "challenge": "将向量维度改为1536，重新估算。"
  },
  "22": {
    "file": "neuron.py",
    "code": "def neuron(x, w, b):\n    z = sum(i * j for i, j in zip(x, w)) + b\n    return 1 if z >= 0 else -1\n\nx = [1, 0, 1]\nw = [0.3, 0.3, 0.3]\nb = -0.4\nprint(neuron(x, w, b))\n",
    "focus": [
      2,
      3
    ],
    "challenge": "改变输入和权重，寻找判断逆转。"
  },
  "23": {
    "file": "perceptron_inference.py",
    "code": "def neuron(x, w, b):\n    z = sum(i * j for i, j in zip(x, w)) + b\n    return 1 if z >= 0 else -1\n\nx = [1, 0, 1]\nw = [0.3, 0.3, 0.3]\nb = -0.4\nprint(neuron(x, w, b))\n",
    "focus": [
      2,
      3
    ],
    "challenge": "改变输入和权重，寻找判断逆转。"
  },
  "24": {
    "file": "activation.py",
    "code": "def hard_threshold(score, threshold=60):\n    return 1 if score >= threshold else -1\n\nfor score in [59, 60, 61]:\n    print(score, hard_threshold(score))\n",
    "challenge": "修改阈值，观察硬决策。"
  },
  "25": {
    "file": "bias.py",
    "code": "x = [1, 0, 1]\nw = [0.3, 0.3, 0.3]\nb = -0.4\nz1 = sum(i * j for i, j in zip(x, w)) + b\nz2 = sum(i * j for i, j in zip([1] + x, [b] + w))\nprint(z1, z2)\n",
    "challenge": "修改 w、x、b，验证两种计算形式。"
  },
  "26": {
    "file": "forward.py",
    "code": "x = [1, 0, 1]\nw = [0.3, 0.3, 0.3]\nb = -0.4\ncontributions = [i * j for i, j in zip(x, w)]\nz = sum(contributions) + b\ny = 1 if z >= 0 else -1\nprint(contributions, z, y)\n",
    "challenge": "改变一个输入，观察前向传播。"
  },
  "27": {
    "file": "linear.py",
    "runtime": "local",
    "code": "import torch\nfrom torch import nn\n\nlayer = nn.Linear(3, 1)\nx = torch.tensor([1., 0., 1.])\nz = layer(x)\ny = torch.where(z >= 0, 1, -1)\nprint(layer.weight, layer.bias)\nprint(z, y)\n",
    "focus": [
      4,
      6,
      7
    ],
    "preview": 9,
    "challenge": "PyTorch 示例支持编辑、复制，需要在本地 PyTorch 环境运行。"
  },
  "29": {
    "file": "perceptron.py",
    "code": "from itertools import product\n\nX = list(product([0, 1], repeat=3))\nlabels = [1 if sum(x) >= 2 else -1 for x in X]\nw = [0.0] * 3\nb, eta = 0.0, 0.1\n\nfor epoch in range(100):\n    mistakes = 0\n    for x, y in zip(X, labels):\n        z = sum(a * v for a, v in zip(w, x)) + b\n        pred = 1 if z >= -1e-10 else -1\n        e = y - pred\n        if e:\n            w = [a + eta * e * v for a, v in zip(w, x)]\n            b += eta * e\n            mistakes += 1\n    print(epoch + 1, mistakes, w, round(b, 3))\n    if mistakes == 0:\n        break\n",
    "focus": [
      13,
      15,
      16
    ],
    "challenge": "修改 eta 或样本顺序，观察收敛过程。"
  },
  "30": {
    "file": "weight_update.py",
    "code": "x = [1, 0, 1]\nw = [0.1, 0.1, 0.1]\nb, eta, y = -0.3, 0.1, 1\nz = sum(a * v for a, v in zip(w, x)) + b\npred = 1 if z >= 0 else -1\ne = y - pred\nw = [a + eta * e * v for a, v in zip(w, x)]\nb += eta * e\nnew_z = sum(a * v for a, v in zip(w, x)) + b\nprint(\"Before:\", z, \"After:\", new_z)\nprint(\"Weights:\", w, \"Bias:\", b)\n",
    "focus": [
      7,
      8
    ],
    "challenge": "改动 eta，观察更新前后的得分。"
  }
};
