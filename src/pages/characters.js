import { friends, grownups, classRules } from '../data/characters.js';
import { asset } from '../utils/asset.js';
import { escapeHTML } from '../utils/dom.js';
import { icon } from '../utils/icons.js';

const profile = (friend, index) => {
  const reverse = index % 2 === 1;
  return `
    <article class="profile ${reverse ? 'profile--reverse' : ''}" id="${friend.id}" style="--profile-color:${friend.color};--profile-soft:${friend.soft}">
      <figure class="profile__portrait">
        <span class="profile__number">${String(index + 1).padStart(2, '0')}</span>
        <img src="${asset(friend.image)}" alt="${escapeHTML(friend.alt)}" width="900" height="1200" loading="lazy" />
        <figcaption>${friend.english ? `${friend.english} · ` : ''}${friend.name}</figcaption>
      </figure>
      <div class="profile__content">
        <div class="profile__topline">
          <span class="tag" style="--tag-color:${friend.color};--tag-soft:${friend.soft}">${friend.badge}</span>
          <span>${friend.role}</span>
        </div>
        <h2>${friend.name}<small>${friend.english ? `${friend.english} · ` : ''}${friend.age}</small></h2>
        <p class="profile__tagline">“${escapeHTML(friend.tagline)}”</p>
        <p class="profile__description">${escapeHTML(friend.description)}</p>
        <ul class="trait-list" aria-label="${friend.name}的性格关键词">
          ${friend.traits.map((trait) => `<li>${trait}</li>`).join('')}
        </ul>
        <div class="profile__details">
          <div><span>喜欢</span><p>${friend.likes.join(' · ')}</p></div>
          <div><span>擅长</span><p>${escapeHTML(friend.strengths)}</p></div>
          <div><span>还在练习</span><p>${escapeHTML(friend.weakness)}</p></div>
        </div>
        <blockquote class="profile__quote">${icon('quote')}<p>“${escapeHTML(friend.quote)}”</p></blockquote>
        <div class="profile__footer">
          <span class="profile__stories">${friend.id === 'joye' ? '10 篇日记，都是她写的' : `第一次出现：第 ${friend.id === 'liwenyun' ? '05' : friend.id === 'weijiayue' ? '06' : friend.id === 'fangjiatong' ? '03' : friend.id === 'yangyilu' ? '08' : '02'} 篇`}</span>
          <a class="text-link" href="#/stories?q=${encodeURIComponent(friend.name)}">在故事里找${friend.name} ${icon('arrowRight')}</a>
        </div>
      </div>
    </article>
  `;
};

export const charactersPage = {
  title: '人物介绍',
  description: '认识于佳宜、李文允、魏佳悦、方嘉桐、杨依鹿、张申浦，以及星光国际幼儿园小一班的大人们。',
  render: () => `
    <div class="page page--characters">
      <section class="characters-hero">
        <div class="page-shell characters-hero__inner">
          <div class="characters-hero__text">
            <p class="eyebrow"><span class="eyebrow__line"></span>星光国际幼儿园 · 小一班</p>
            <h1>小一班的朋友们</h1>
            <p class="characters-hero__subtitle">一个日记的作者，五个新朋友，还有每天在门口等他们的大人。</p>
            <div class="characters-hero__meta">
              <span>${icon('user')} 5 位小朋友</span>
              <span>${icon('heart')} 2 位老师</span>
              <span>${icon('sun')} 小班寒假</span>
            </div>
            <a class="button button--primary" href="#/stories/1">从第 1 篇开始认识 ${icon('arrowRight')}</a>
          </div>
          <div class="characters-hero__collage" aria-label="佳宜和小一班的朋友们">
            ${friends
              .slice(0, 4)
              .map(
                (friend, index) => `<div class="collage-card collage-card--${index + 1}" style="--collage-color:${friend.color};--collage-soft:${friend.soft}">
                  <img src="${asset(friend.image)}" alt="${escapeHTML(friend.alt)}" width="900" height="1200" fetchpriority="${index < 2 ? 'high' : 'auto'}" />
                  <span>${friend.name}</span>
                </div>`
              )
              .join('')}
            <span class="characters-hero__badge">${icon('clover')} 小一班</span>
          </div>
        </div>
      </section>

      <div class="page-shell page-shell--narrow">
        <section class="characters-intro">
          <p class="characters-intro__lead">他们不是五个“完美小孩”。有人太安静，有人太着急，有人太在意裙子上的一个小水滴。</p>
          <p>但他们会把最后一块小鱼饼干分一半，会在朋友不开心的时候搬一把椅子坐在旁边，也会在放学门口，等一等走得慢的那个人。</p>
        </section>

        <section class="profiles" aria-label="小一班的小朋友">
          ${friends.map((friend, index) => profile(friend, index)).join('')}
        </section>

        <section class="grownups-section" aria-labelledby="grownups-title">
          <div class="section-heading">
            <p class="eyebrow"><span class="eyebrow__line"></span>故事里的大人</p>
            <h2 id="grownups-title">他们也在学着当大人</h2>
            <p>爸爸会写出 Bug，妈妈会堵在路上，老师也会蹲下来，认真听一个三岁小孩把话说完。</p>
          </div>
          <div class="grownups-grid">
            ${grownups
              .map(
                (grownup) => `
              <article class="grownup-card" style="--grownup-color:${grownup.color};--grownup-soft:${grownup.soft}">
                <span class="grownup-card__avatar">${grownup.initial}</span>
                <div>
                  <span class="grownup-card__role">${grownup.role}</span>
                  <h3>${grownup.name}</h3>
                  <p>${escapeHTML(grownup.description)}</p>
                  <div class="grownup-card__likes">${grownup.likes.map((like) => `<span>${like}</span>`).join('')}</div>
                </div>
              </article>
            `
              )
              .join('')}
          </div>
        </section>

        <section class="clover-rules" aria-labelledby="class-rules-title">
          <div class="clover-rules__visual">
            <img src="${asset('images/decorations/classroom.webp')}" alt="小一班的教室门口贴着一棵全班一起画的小树，门边挂着小书包" width="1024" height="768" loading="lazy" />
            <span class="clover-rules__stamp">${icon('clover')} 小一班</span>
          </div>
          <div class="clover-rules__content">
            <p class="eyebrow"><span class="eyebrow__line"></span>贴在门后的小纸</p>
            <h2 id="class-rules-title">小一班的四条小约定</h2>
            <p class="clover-rules__note">这四条约定是林老师念、小朋友一起点头定下的。字是老师写的，小手指印是每个人自己按的。</p>
            <ol class="rules-list">
              ${classRules.map((rule, index) => `<li><span>${String(index + 1).padStart(2, '0')}</span><p>${rule}</p></li>`).join('')}
            </ol>
            <a class="text-link" href="#/stories/2">读《寒假第二天，我们先排练了一次过年》 ${icon('arrowRight')}</a>
          </div>
        </section>

        <section class="clover-rules" aria-labelledby="name-title">
          <div class="clover-rules__visual">
            <img src="${asset('images/characters/joye.webp')}" alt="于佳宜：齐肩黑发、别着黄色星星发卡的三岁半女孩" width="900" height="1200" loading="lazy" />
            <span class="clover-rules__stamp">${icon('star')} 成长小口袋</span>
          </div>
          <div class="clover-rules__content">
            <p class="eyebrow"><span class="eyebrow__line"></span>寒假里一直带着的东西</p>
            <h2 id="name-title">一只小口袋，装着半个学期</h2>
            <p class="clover-rules__note">口袋里装着上学期的小画、一张和林老师的合影，还有一张揉皱的糖纸。开学前夜，我又画了一个雪人、一只兔子灯和一碗汤圆，塞了进去。</p>
            <a class="text-link" href="#/stories/10">读《灯笼亮着，书包也收拾好了》 ${icon('arrowRight')}</a>
          </div>
        </section>

        <aside class="characters-cta">
          <span class="characters-cta__icon">${icon('sparkle')}</span>
          <div>
            <h2>故事还在继续</h2>
            <p>中班、大班，还有更远的小学。窗台上的小豆子会在春天发芽，小一班的朋友们还会一起过很多很多天。现在，先把这 10 个寒假故事读完吧。</p>
            <div class="characters-cta__actions">
              <a class="button button--primary" href="#/stories">打开故事目录</a>
              <a class="button button--ghost" href="#/about">了解整个系列 ${icon('arrowRight')}</a>
            </div>
          </div>
        </aside>
      </div>
    </div>
  `
};
