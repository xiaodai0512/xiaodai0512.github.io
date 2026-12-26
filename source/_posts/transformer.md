---
title: Transformer 笔记·未整理
date: 2026-12-23 13:46:01
kind: 随笔
math: true
---
## 基础概念

编码器不断理解输入的句子，解码器根据编码器的理解和已经解出来的内容预测下一个token

## 编码器

Inputs -> Tokenization 分词，得到一组token[]张量。

Inputs Embedding 它会将Token ID 转化为模型能够处理的向量，最后将整个张量乘上一个$\sqrt{d_{model}}$，张量变化: $(L) -> (L, d_{model})$

Positional Encoding 位置编码 模型为了能够区分位置关系，采用正弦和余弦编码：
选择一组Token对，其位置编码为pos，i为token对的编号，维护PE位置矩阵为$PE_{(pos, 2i)} = sin(\frac{pos}{10000^{2i/d_{model}}})$, $PE_{(pos, 2i + 1)} = cos(\frac{pos}{10000^{2i/d_{model}}})$。最后将Embedding处理后的$X=X+PE$，张量规模不变。

`CS336里面讲到的RoPE就是这个位置编码的一个变体`

Multi-Head Attention 多头注意力 现在有了经过前面转化得到的输入量，准备$W_Q$, $W_K$, $W_V$三个可训练的权重矩阵，规模为$(d_{model}, d_{q/k/v})$，后者相等。并有$Q=X W_Q, K,V$同理。张量形式为(L, d_q)。对于每一个注意力头，计算一次注意力函数，得到一组张量规模为(L, d_q)的注意力分数。

实际模型中有h个不同的权重矩阵，会得到h组不同的注意力分数，然后拼接:$H=Concat(head_1, head_2, ..., head_h)$，张量规模$(L, hd_q)$，最后再用一个输出投影矩阵$W_O$,得到$MHA(X)=HW_O$。

Add & Norm 残差与归一化 残差用的是将原始数据与Attention计算数据相加$Y=X+MHA(X)$。

归一化是$LayerNorm(y)=\gamma{} \frac{y-\mu}{\sqrt{\sigma{}^2 + \epsilon}} + \beta{}$，$\gamma, \beta$是可训练的缩放/偏移参数，而$\epsilon$是防止除以零的保护小参数

`现在倒是基本上用的是Pre-Norm了，将层归一化提到了残差的外面`

Feed Forward 套了层神经网络，升维 -> 激活 -> 降维

## 解码器

是自回归生成

Outputs 分词，但是之前已经生成的内容，初始为\<BOS>

Masked Multi-Head Attention 把尚未得知的部分加上一个负无穷。

Multi-Head Attention/Cross Attention K与V从编码器最终提供的数据计算结果，Q从解码器提供的数据计算。

Linear + Softmax 输出层 前边套了一个权重矩阵，将得到的张量转化为对各token的输出分数，softmax转化为概率。

## 注意力函数

什么是注意力函数：将一个查询Query和一组键值对（Key, Value）映射为一组输出。查询、键、值和输出都是向量。输出是各项的加权和，我们取：$Attention(Q,K,V) = softmax(\frac{QK^T}{\sqrt{d_k}})V$，$\sqrt{d_k}$也是防止softmax梯度爆炸的一个优化项

## 一些有趣的推演
暂略
