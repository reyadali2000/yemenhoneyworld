import { Component, computed, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CategoryId, Product } from '../../models/catalog.models';
import { CartService } from '../../services/cart.service';
import { CatalogService } from '../../services/catalog.service';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [RouterLink],
  template: `
    <!-- الواجهة الاستوديو الرئيسية للشركة -->
    <section class="corp-hero">
      <div class="hero-studio-glow" aria-hidden="true"></div>
      <div class="container corp-hero-grid">
        <!-- العمود الأيمن: المحتوى والمؤشرات -->
        <div class="corp-hero-content">
          <div class="hero-pill-badge">
            <span class="badge-dot" aria-hidden="true"></span>
            <span>الموقع الرسمي لشركة عالم العسل اليمني</span>
          </div>

          <h1>
            نحل اليمن إلى العالم
            <span>أصالة تتجاوز التوقعات</span>
          </h1>

          <p class="corp-lead">
            {{ catalog.siteConfig.description }}
          </p>

          <div class="corp-hero-actions">
            <a routerLink="/shop" class="btn-hero-primary">
              <span>الدخول إلى المتجر الإلكتروني</span>
              <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <path d="m12 19-7-7 7-7"/><path d="M19 12H5"/>
              </svg>
            </a>

            <a routerLink="/about" class="btn-hero-story">
              <span class="story-play-circle" aria-hidden="true">
                <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor">
                  <polygon points="7 5 19 12 7 19 7 5"/>
                </svg>
              </span>
              <span class="story-btn-text">
                <strong>تعرّف على شركة عالم العسل</strong>
                <small>القصة والمعايير اليمنية</small>
              </span>
            </a>
          </div>

          <div class="hero-metrics-row" aria-label="أبرز مؤشرات الشركة">
            @for (m of catalog.milestones; track m.label; let last = $last) {
              <div class="hero-metric-item" [class.no-divider]="last">
                <strong>{{ m.number }}</strong>
                <span>{{ m.label }}</span>
              </div>
            }
          </div>

          <a routerLink="/shop/product/11005" class="hero-latest-card">
            <div class="latest-thumb-wrap">
              <img
                src="assets/hero-honey-jar-cutout.png"
                alt="عسل السدر الدوعني الملكي"
              />
            </div>
            <div class="latest-card-body">
              <strong>أحدث إصداراتنا الملكية</strong>
              <span>عسل السدر الدوعني الملكي — قطفة أولى موثقة</span>
            </div>
            <span class="latest-arrow-btn" aria-hidden="true">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round">
                <path d="m12 19-7-7 7-7"/><path d="M19 12H5"/>
              </svg>
            </span>
          </a>
        </div>

        <!-- العمود الأيسر: عبوة عسل واحدة محورية + شريط التفاف + بطاقات زجاجية عائمة -->
        <div class="hero-studio-visual">
          <div class="hero-studio-stage">
            <!-- مسرح العبوة المعزول لضمان ثبات الشريط الدائري حولها -->
            <div class="studio-jar-canvas">
              <div class="studio-jar-base-shadow" aria-hidden="true"></div>

              <!-- النصف الخلفي من الشريط الدائري الملتف -->
              <svg class="ribbon-svg ribbon-back" viewBox="0 0 470 500" fill="none" aria-hidden="true">
                <path
                  d="M 33.5 332.8 A 206 86 -12 0 1 436.5 247.2"
                  stroke="#FCA311"
                  stroke-width="24"
                  stroke-linecap="round"
                  opacity="0.82"
                />
              </svg>

              <!-- عبوة عسل كاملة واضحة دون تمويه -->
              <div class="studio-jar-frame">
                <img
                  src="assets/hero-honey-jar-cutout.png"
                  alt="عبوة عسل السدر الدوعني الملكي — عالم العسل اليمني"
                  class="studio-jar-img"
                />
              </div>

              <!-- النصف الأمامي المتصل من الشريط الدائري الملتف -->
              <svg class="ribbon-svg ribbon-front" viewBox="0 0 470 500" fill="none" aria-hidden="true">
                <defs>
                  <path id="heroOrbitalFrontPath" d="M 33.5 332.8 A 206 86 -12 0 0 436.5 247.2" />
                </defs>
                <use href="#heroOrbitalFrontPath" stroke="#FCA311" stroke-width="26" stroke-linecap="round" />
                <text fill="#FFFFFF" font-size="13.5" font-weight="800" dy="4.5">
                  <textPath href="#heroOrbitalFrontPath" startOffset="50%" text-anchor="middle">
                    نقاء 100%  •  فحص مخبري معتمد  •  عسل سدر دوعني
                  </textPath>
                </text>
              </svg>
            </div>

            <!-- خطوط ونقاط ربط البطاقات العائمة نحو العبوة (سطح المكتب) -->
            <svg class="connector-svg" viewBox="0 0 640 540" fill="none" aria-hidden="true">
              <polyline points="325,92 252,72 226,72" stroke="#E5E5E5" stroke-width="1.5" />
              <circle cx="325" cy="92" r="3.5" fill="#FCA311" />

              <polyline points="312,210 250,206 226,206" stroke="#E5E5E5" stroke-width="1.5" />
              <circle cx="312" cy="210" r="3.5" fill="#FCA311" />

              <polyline points="318,358 250,338 226,338" stroke="#E5E5E5" stroke-width="1.5" />
              <circle cx="318" cy="358" r="3.5" fill="#FCA311" />
            </svg>

            <!-- 3 بطاقات زجاجية عائمة متصلة بالعبوة -->
            <a routerLink="/about" class="floating-glass-card fc-lab">
              <span class="fc-icon" aria-hidden="true">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                  <path d="M9 3h6"/><path d="M10 3v6.5L5.2 18a2 2 0 0 0 1.7 3h10.2a2 2 0 0 0 1.7-3L14 9.5V3"/><path d="M8.5 14h7"/>
                </svg>
              </span>
              <div class="fc-text">
                <strong>فحص مخبري معتمد</strong>
                <span>جودة ونقاء موثقان في كل قطفة</span>
              </div>
              <span class="fc-arrow" aria-hidden="true">
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
                  <path d="m12 19-7-7 7-7"/><path d="M19 12H5"/>
                </svg>
              </span>
            </a>

            <a routerLink="/branches" class="floating-glass-card fc-branches">
              <span class="fc-icon" aria-hidden="true">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                  <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/>
                </svg>
              </span>
              <div class="fc-text">
                <strong>13 فرعاً في اليمن</strong>
                <span>حضور تجاري يغطي المحافظات</span>
              </div>
              <span class="fc-arrow" aria-hidden="true">
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
                  <path d="m12 19-7-7 7-7"/><path d="M19 12H5"/>
                </svg>
              </span>
            </a>

            <a routerLink="/services" class="floating-glass-card fc-export">
              <span class="fc-icon" aria-hidden="true">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                  <circle cx="12" cy="12" r="10"/><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"/><path d="M2 12h20"/>
                </svg>
              </span>
              <div class="fc-text">
                <strong>تجزئة وجملة وتصدير</strong>
                <span>حلول متكاملة للأفراد والأسواق</span>
              </div>
              <span class="fc-arrow" aria-hidden="true">
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
                  <path d="m12 19-7-7 7-7"/><path d="M19 12H5"/>
                </svg>
              </span>
            </a>

            <div class="hero-scroll-cue">
              <span>تصفح للأسفل</span>
              <span class="scroll-mouse" aria-hidden="true">
                <span class="scroll-wheel"></span>
              </span>
              <span class="scroll-line" aria-hidden="true"></span>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- نبذة مؤسسية سريعة -->
    <section class="section-block">
      <div class="container about-preview-grid">
        <div>
          <div class="section-heading">
            <span class="eyebrow">الهوية المؤسسية</span>
            <h2>شركة متكاملة تجمع بين أصالة المناحل اليمنية والتوثيق العلمي الحديث</h2>
            <p>
              تعمل شركة عالم العسل اليمني كمنظومة تجارية متخصصة في إنتاج وفرز وتعبئة العسل اليمني
              بأصنافه النادرة، إلى جانب التمور الفاخرة، الزيوت الطبيعية النقية، مستحضرات العناية
              الشخصية، والمكسرات اليمنية.
            </p>
          </div>
          <div class="pillars-list">
            <div class="pillar-item">
              <span class="pillar-idx">01</span>
              <div>
                <strong>انتشار في 6 محافظات</strong>
                <p>13 فرعاً في صنعاء، عدن، تعز، الحديدة، إب، وعمران لخدمتكم.</p>
              </div>
            </div>
            <div class="pillar-item">
              <span class="pillar-idx">02</span>
              <div>
                <strong>توثيق طبي وبيولوجي</strong>
                <p>دليل معرفي موثق للفوائد العلاجية والغذائية لكل صنف.</p>
              </div>
            </div>
            <div class="pillar-item">
              <span class="pillar-idx">03</span>
              <div>
                <strong>تجزئة وجملة وتصدير</strong>
                <p>خدمة الأفراد، المتاجر، المؤسسات، وأسواق التصدير الدولية.</p>
              </div>
            </div>
          </div>
          <div style="margin-top:1.75rem;display:flex;gap:0.85rem;flex-wrap:wrap;">
            <a routerLink="/about" class="btn-obsidian">اقرأ قصة الشركة الكاملة ←</a>
            <a routerLink="/branches" class="btn-outline-dark">استعرض الفروع والانتشار</a>
          </div>
        </div>

        <div class="corporate-quote-box">
          <div class="quote-emblem">
            <img src="assets/logo.png" alt="شعار عالم العسل اليمني" style="width:74px;height:74px;object-fit:contain;" />
          </div>
          <blockquote>
            «رؤيتنا أن نكون السفير الأول لمنتجات النحل والطبيعة اليمنية عالمياً، عبر الجمع بين
            النقاء الفطري من أودية اليمن وجبالها، وأعلى معايير التوثيق والجودة والتغليف.»
          </blockquote>
          <div class="quote-author">
            <strong>{{ catalog.siteConfig.companyName }}</strong>
            <span>{{ catalog.siteConfig.slogan }} — {{ catalog.siteConfig.sloganEn }}</span>
          </div>
        </div>
      </div>
    </section>

    <!-- تشكيلة مختارة من الكنوز اليمنية -->
    <section class="section-block-alt">
      <div class="container">
        <div class="section-heading" style="display:flex;justify-content:space-between;align-items:flex-end;flex-wrap:wrap;gap:1rem;">
          <div>
            <span class="eyebrow">كنوزنا المختارة</span>
            <h2>إصدارات ملكية من قلب المناحل اليمنية</h2>
            <p>تنقّل بين الأقسام لاستكشاف مختاراتنا المنتقاة بعناية والمتوفرة للطلب الفوري.</p>
          </div>
          <a routerLink="/shop" class="btn-gold">استعرض المتجر كاملاً ←</a>
        </div>

        <div class="curated-tabs">
          @for (cat of catalog.categories; track cat.id) {
            @if (cat.id !== 'all') {
              <button
                type="button"
                class="curated-tab-btn"
                [class.active]="curatedCategory() === cat.id"
                (click)="curatedCategory.set(cat.id)"
              >
                <span>{{ cat.shortName }}</span>
              </button>
            }
          }
        </div>

        <div class="curated-grid">
          @for (item of featuredProducts(); track item.code) {
            <article class="curated-card">
              <a [routerLink]="['/shop/product', item.code]" class="curated-media">
                @if (item.badge) {
                  <span class="curated-badge">{{ item.badge }}</span>
                }
                <img [src]="item.image" [alt]="item.name" loading="lazy" />
              </a>
              <div class="curated-body">
                <span class="curated-cat">{{ item.subCategory }} • {{ item.unit }}</span>
                <a [routerLink]="['/shop/product', item.code]" class="curated-title">{{ item.name }}</a>
                <div class="curated-footer">
                  <div class="curated-price">
                    {{ catalog.formatPrice(item.price) }}
                    @if (item.price) {
                      <small>{{ catalog.siteConfig.currency }}</small>
                    }
                  </div>
                  <div class="curated-actions">
                    <button
                      type="button"
                      class="curated-add-btn"
                      [class.added]="justAddedCode() === item.code"
                      (click)="quickAdd(item)"
                    >
                      {{ justAddedCode() === item.code ? 'تمت الإضافة' : 'أضف للسلة' }}
                    </button>
                    <a [routerLink]="['/shop/product', item.code]" class="curated-view-btn" title="تفاصيل المنتج">←</a>
                  </div>
                </div>
              </div>
            </article>
          }
        </div>
      </div>
    </section>

    <!-- رحلة القطرة الذهبية — معايير الفخامة والنقاء -->
    <section class="journey-strip">
      <div class="container">
        <div class="journey-header">
          <span class="eyebrow-dark">معايير الفخامة والنقاء</span>
          <h2>رحلة القطرة الذهبية — من المنحل إلى مائدتك</h2>
        </div>
        <div class="journey-grid">
          @for (step of journeySteps; track step.num) {
            <div class="journey-card">
              <div class="journey-num-display">{{ step.num }}</div>
              <h3>{{ step.title }}</h3>
              <p>{{ step.desc }}</p>
            </div>
          }
        </div>
      </div>
    </section>

    <!-- قطاعات العمل الستة (عرض مؤسسي بدون أسعار) -->
    <section class="section-block">
      <div class="container">
        <div class="section-heading" style="display:flex;justify-content:space-between;align-items:flex-end;flex-wrap:wrap;gap:1rem;">
          <div>
            <span class="eyebrow">أنشطة وقطاعات الشركة</span>
            <h2>ستة قطاعات تخصصية تحت سقف واحد</h2>
            <p>تغطي أنشطتنا التجارية دورة الإنتاج والتوريد لستة قطاعات رئيسية من الطبيعة اليمنية.</p>
          </div>
          <a routerLink="/activities" class="btn-outline-dark">تفاصيل كافة القطاعات ←</a>
        </div>

        <div class="sectors-grid">
          @for (cat of catalog.categories; track cat.id; let idx = $index) {
            @if (cat.id !== 'all') {
              <article class="sector-card" [class.sector-featured]="idx === 1">
                <div class="sector-img-wrap">
                  <img [src]="cat.coverImage" [alt]="cat.name" loading="lazy" />
                </div>
                <div class="sector-body">
                  <h3>{{ cat.name }}</h3>
                  <p>{{ cat.corporateSummary }}</p>
                  <div class="sector-actions">
                    <a routerLink="/activities" class="sector-link">عن القطاع</a>
                    <a routerLink="/shop" [queryParams]="{ category: cat.id }" class="sector-shop-link">
                      تسوق في المتجر ←
                    </a>
                  </div>
                </div>
              </article>
            }
          }
        </div>
      </div>
    </section>

    <!-- خدماتنا للأفراد والأعمال -->
    <section class="section-block-alt">
      <div class="container">
        <div class="section-heading" style="display:flex;justify-content:space-between;align-items:flex-end;flex-wrap:wrap;gap:1rem;">
          <div>
            <span class="eyebrow">خدماتنا المؤسسية والتجارية</span>
            <h2>حلول متكاملة للأفراد والتجار وشركاء التصدير</h2>
          </div>
          <a routerLink="/services" class="btn-outline-dark">كافة الخدمات ←</a>
        </div>

        <div class="services-preview-grid">
          @for (srv of catalog.services; track srv.id; let idx = $index) {
            <div class="service-card">
              <div class="service-top-meta">
                <span class="service-idx">0{{ idx + 1 }}</span>
                <span class="service-audience">{{ srv.audience }}</span>
              </div>
              <h3>{{ srv.title }}</h3>
              <p>{{ srv.summary }}</p>
            </div>
          }
        </div>
      </div>
    </section>

    <!-- بوابة الانتقال السلس إلى المتجر الإلكتروني أو التواصل -->
    <section class="cta-bridge">
      <div class="container cta-bridge-inner">
        <div>
          <span class="eyebrow-dark">تجربة التسوق الإلكتروني</span>
          <h2>هل تبحث عن طلب منتجاتنا أو الاطلاع على الأسعار والفوائد الطبية؟</h2>
          <p>
            انتقل إلى المتجر الإلكتروني الرسمي لاستعراض كافة الأصناف الـ {{ catalog.products.length }}،
            مقارنة الأسعار، قراءة الفوائد البيولوجية، وإرسال طلبك مباشرة عبر السلة.
          </p>
        </div>
        <div class="cta-bridge-actions">
          <a routerLink="/shop" class="btn-gold">الانتقال إلى المتجر الإلكتروني</a>
          <a routerLink="/contact" class="btn-outline-light">تواصل مع الإدارة والمبيعات</a>
        </div>
      </div>
    </section>
  `,
  styles: [`
    .corp-hero {
      position: relative;
      overflow: hidden;
      background:
        radial-gradient(circle at 22% 48%, rgba(252, 163, 17, 0.14) 0%, rgba(255, 255, 255, 0) 44%),
        radial-gradient(circle at 18% 58%, rgba(20, 33, 61, 0.06) 0%, rgba(255, 255, 255, 0) 56%),
        #FFFFFF;
      color: #000000;
      padding: 8.15rem 0 4.25rem;
      border-bottom: 1px solid #E5E5E5;
    }

    .hero-studio-glow {
      position: absolute;
      width: 560px;
      height: 560px;
      top: -140px;
      left: 6%;
      border-radius: 50%;
      background: radial-gradient(circle, rgba(252, 163, 17, 0.1) 0%, transparent 68%);
      filter: blur(28px);
      pointer-events: none;
    }

    .corp-hero-grid {
      position: relative;
      z-index: 1;
      display: grid;
      grid-template-columns: 1fr 1.04fr;
      gap: 2.5rem;
      align-items: center;
    }

    .corp-hero-content {
      min-width: 0;
      animation: fadeUpIn 0.65s ease-out both;
    }

    .hero-pill-badge {
      display: inline-flex;
      align-items: center;
      gap: 0.55rem;
      background: #FFFFFF;
      border: 1px solid #E5E5E5;
      color: #14213D;
      font-size: 0.82rem;
      font-weight: 700;
      padding: 0.42rem 0.95rem;
      border-radius: 999px;
      margin-bottom: 1.35rem;
      box-shadow: 0 4px 14px rgba(20, 33, 61, 0.05);
    }

    .badge-dot {
      width: 8px;
      height: 8px;
      border-radius: 50%;
      background: #FCA311;
      flex-shrink: 0;
    }

    .corp-hero h1 {
      font-family: var(--font-display);
      font-size: 3.3rem;
      font-weight: 800;
      line-height: 1.15;
      margin-bottom: 1.1rem;
      color: #000000;
      letter-spacing: -0.015em;
    }

    .corp-hero h1 span {
      display: block;
      font-family: var(--font-display);
      font-size: 3.1rem;
      font-weight: 800;
      color: #FCA311;
      margin-top: 0.2rem;
    }

    .corp-lead {
      color: rgba(20, 33, 61, 0.82);
      font-size: 1rem;
      line-height: 1.85;
      max-width: 600px;
      text-wrap: pretty;
      margin-bottom: 1.85rem;
    }

    .corp-hero-actions {
      display: flex;
      align-items: center;
      gap: 1.1rem;
      flex-wrap: wrap;
    }

    .btn-hero-primary {
      display: inline-flex;
      align-items: center;
      gap: 0.65rem;
      background: #FCA311;
      color: #000000;
      font-weight: 800;
      font-size: 0.95rem;
      padding: 0.86rem 1.55rem;
      border-radius: 999px;
      border: 1px solid #FCA311;
      box-shadow: 0 10px 24px rgba(252, 163, 17, 0.28);
      transition: var(--transition);
    }

    .btn-hero-primary:hover {
      transform: translateY(-2px);
      box-shadow: 0 14px 30px rgba(252, 163, 17, 0.38);
      filter: brightness(1.04);
    }

    .btn-hero-story {
      display: inline-flex;
      align-items: center;
      gap: 0.72rem;
      padding: 0.35rem 0.45rem;
      border-radius: 999px;
      transition: var(--transition);
    }

    .btn-hero-story:hover .story-play-circle {
      border-color: #FCA311;
      transform: scale(1.06);
      box-shadow: 0 8px 20px rgba(252, 163, 17, 0.2);
    }

    .story-play-circle {
      width: 44px;
      height: 44px;
      border-radius: 50%;
      background: #FFFFFF;
      border: 1px solid #E5E5E5;
      color: #FCA311;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      box-shadow: 0 6px 16px rgba(20, 33, 61, 0.08);
      transition: var(--transition);
      flex-shrink: 0;
    }

    .story-btn-text {
      display: flex;
      flex-direction: column;
      line-height: 1.25;
    }

    .story-btn-text strong {
      font-size: 0.88rem;
      font-weight: 800;
      color: #000000;
    }

    .story-btn-text small {
      font-size: 0.74rem;
      color: rgba(20, 33, 61, 0.68);
      font-weight: 600;
    }

    .hero-metrics-row {
      display: grid;
      grid-template-columns: repeat(4, minmax(0, 1fr));
      gap: 0.75rem;
      margin-top: 2.35rem;
      margin-bottom: 1.85rem;
      max-width: 560px;
    }

    .hero-metric-item {
      position: relative;
      padding-left: 0.75rem;
      border-left: 1px solid #E5E5E5;
    }

    .hero-metric-item.no-divider {
      border-left: none;
      padding-left: 0;
    }

    .hero-metric-item strong {
      display: block;
      font-family: var(--font-display);
      font-size: 1.55rem;
      font-weight: 800;
      color: #000000;
      line-height: 1.15;
    }

    .hero-metric-item span {
      display: block;
      margin-top: 0.2rem;
      font-size: 0.74rem;
      font-weight: 600;
      color: rgba(20, 33, 61, 0.75);
      line-height: 1.4;
    }

    .hero-latest-card {
      display: flex;
      align-items: center;
      gap: 0.9rem;
      max-width: 400px;
      padding: 0.72rem 0.78rem;
      border-radius: 18px;
      background: rgba(255, 255, 255, 0.88);
      backdrop-filter: blur(16px);
      -webkit-backdrop-filter: blur(16px);
      border: 1px solid #E5E5E5;
      box-shadow: 0 14px 32px rgba(20, 33, 61, 0.06), inset 0 1px 0 #FFFFFF;
      transition: var(--transition);
    }

    .hero-latest-card:hover {
      border-color: #FCA311;
      transform: translateY(-2px);
      box-shadow: 0 18px 36px rgba(20, 33, 61, 0.1);
    }

    .latest-thumb-wrap {
      width: 58px;
      height: 58px;
      padding: 4px;
      border-radius: 12px;
      overflow: hidden;
      background: #FFFFFF;
      border: 1px solid #E5E5E5;
      flex-shrink: 0;
    }

    .latest-thumb-wrap img {
      width: 100%;
      height: 100%;
      object-fit: contain;
    }

    .latest-card-body {
      flex: 1;
      min-width: 0;
      display: flex;
      flex-direction: column;
      gap: 0.12rem;
    }

    .latest-card-body strong {
      font-size: 0.88rem;
      font-weight: 800;
      color: #000000;
    }

    .latest-card-body span {
      font-size: 0.76rem;
      color: rgba(20, 33, 61, 0.75);
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }

    .latest-arrow-btn {
      width: 34px;
      height: 34px;
      border-radius: 50%;
      border: 1px solid #E5E5E5;
      background: #FFFFFF;
      color: #000000;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      flex-shrink: 0;
      transition: var(--transition);
    }

    .hero-latest-card:hover .latest-arrow-btn {
      background: #FCA311;
      border-color: #FCA311;
    }

    /* مسرح العبوة الاستوديو الواحدة + البطاقات الزجاجية */
    .hero-studio-visual {
      position: relative;
      min-width: 0;
      animation: fadeUpIn 0.8s ease-out 0.1s both;
    }

    .hero-studio-stage {
      position: relative;
      min-width: 0;
      min-height: 540px;
      display: flex;
      align-items: center;
      justify-content: flex-start;
    }

    .studio-jar-canvas {
      position: relative;
      width: 465px;
      max-width: 100%;
      height: 500px;
      margin-right: -18px;
      margin-left: auto;
      display: flex;
      align-items: center;
      justify-content: center;
      flex-shrink: 0;
    }

    .studio-jar-base-shadow {
      position: absolute;
      bottom: 34px;
      left: 50%;
      transform: translateX(-50%);
      width: 52%;
      height: 20px;
      border-radius: 50%;
      background: radial-gradient(ellipse, rgba(20, 33, 61, 0.22) 0%, rgba(20, 33, 61, 0.08) 52%, transparent 76%);
      filter: blur(5px);
      z-index: 1;
      pointer-events: none;
    }

    .ribbon-svg,
    .connector-svg {
      position: absolute;
      inset: 0;
      width: 100%;
      height: 100%;
      pointer-events: none;
    }

    .ribbon-back {
      z-index: 1;
    }

    .ribbon-front {
      z-index: 4;
      filter: drop-shadow(0 10px 18px rgba(252, 163, 17, 0.24));
    }

    .connector-svg {
      z-index: 3;
    }

    .studio-jar-frame {
      position: relative;
      z-index: 2;
      width: min(295px, 66%);
      height: auto;
      aspect-ratio: 647 / 960;
      display: flex;
      align-items: center;
      justify-content: center;
    }

    .studio-jar-img {
      width: 100%;
      height: 100%;
      object-fit: contain;
      filter: drop-shadow(0 18px 28px rgba(20, 33, 61, 0.14));
    }

    .floating-glass-card {
      position: absolute;
      z-index: 5;
      display: flex;
      align-items: center;
      gap: 0.62rem;
      width: 226px;
      padding: 0.62rem 0.72rem;
      border-radius: 16px;
      background: rgba(255, 255, 255, 0.88);
      backdrop-filter: blur(18px);
      -webkit-backdrop-filter: blur(18px);
      border: 1px solid #E5E5E5;
      box-shadow: 0 14px 30px rgba(20, 33, 61, 0.08), inset 0 1px 0 #FFFFFF;
      transition: var(--transition);
    }

    .floating-glass-card:hover {
      border-color: #FCA311;
      transform: translateY(-3px);
      box-shadow: 0 18px 34px rgba(20, 33, 61, 0.12);
    }

    .fc-lab {
      top: 40px;
      left: 0;
    }

    .fc-branches {
      top: 170px;
      left: 0;
    }

    .fc-export {
      top: 300px;
      left: 0;
    }

    .fc-icon {
      width: 34px;
      height: 34px;
      border-radius: 10px;
      background: rgba(252, 163, 17, 0.14);
      color: #FCA311;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      flex-shrink: 0;
    }

    .fc-text {
      flex: 1;
      min-width: 0;
      display: flex;
      flex-direction: column;
      gap: 0.08rem;
    }

    .fc-text strong {
      font-size: 0.8rem;
      font-weight: 800;
      color: #000000;
      line-height: 1.25;
    }

    .fc-text span {
      font-size: 0.69rem;
      color: rgba(20, 33, 61, 0.72);
      line-height: 1.35;
    }

    .fc-arrow {
      width: 26px;
      height: 26px;
      border-radius: 50%;
      border: 1px solid #E5E5E5;
      background: #FFFFFF;
      color: #14213D;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      flex-shrink: 0;
      transition: var(--transition);
    }

    .floating-glass-card:hover .fc-arrow {
      background: #FCA311;
      border-color: #FCA311;
      color: #000000;
    }

    .hero-scroll-cue {
      position: absolute;
      bottom: 4px;
      left: 6px;
      z-index: 5;
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 0.35rem;
      color: rgba(20, 33, 61, 0.72);
      font-size: 0.68rem;
      font-weight: 700;
    }

    .scroll-mouse {
      width: 18px;
      height: 28px;
      border-radius: 999px;
      border: 1.5px solid #14213D;
      display: flex;
      justify-content: center;
      padding-top: 5px;
    }

    .scroll-wheel {
      width: 2px;
      height: 5px;
      border-radius: 999px;
      background: #FCA311;
    }

    .scroll-line {
      width: 1px;
      height: 16px;
      background: #E5E5E5;
    }

    .eyebrow-dark {
      display: inline-flex;
      align-items: center;
      gap: 0.65rem;
      color: var(--gold-bright);
      font-size: 0.82rem;
      font-weight: 700;
      letter-spacing: 0.03em;
      margin-bottom: 0.75rem;
    }

    .eyebrow-dark::before {
      content: '';
      width: 24px;
      height: 1.5px;
      background: var(--gold-bright);
    }

    .about-preview-grid {
      display: grid;
      grid-template-columns: 1.15fr 0.85fr;
      gap: 2.5rem;
      align-items: center;
    }

    .pillars-list {
      display: flex;
      flex-direction: column;
      gap: 0.75rem;
    }

    .pillar-item {
      background: var(--bg-card);
      border: 1px solid var(--border-color);
      padding: 1rem 1.25rem;
      border-radius: var(--radius-md);
      display: flex;
      align-items: flex-start;
      gap: 1rem;
      font-size: 0.93rem;
      box-shadow: var(--shadow-sm);
      transition: var(--transition);
    }

    .pillar-item:hover {
      transform: translateX(-4px);
      border-color: var(--gold-primary);
      box-shadow: var(--shadow-md);
    }

    .pillar-idx {
      font-family: var(--font-display);
      font-size: 1.4rem;
      font-weight: 700;
      color: var(--gold-primary);
      line-height: 1.2;
      flex-shrink: 0;
    }

    .pillar-item strong {
      display: block;
      color: var(--obsidian);
      margin-bottom: 0.15rem;
    }

    .pillar-item p {
      color: var(--text-secondary);
      font-size: 0.88rem;
    }

    .corporate-quote-box {
      position: relative;
      overflow: hidden;
      background: linear-gradient(145deg, var(--obsidian), var(--obsidian-soft));
      color: #FFFFFF;
      padding: 2.35rem;
      border-radius: var(--radius-lg);
      border: 2px solid var(--gold-primary);
      box-shadow: var(--shadow-lg), 0 0 30px rgba(252, 163, 17, 0.16);
    }

    .corporate-quote-box::before {
      content: '';
      position: absolute;
      inset: 0;
      opacity: 0.05;
      pointer-events: none;
      background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='56' height='98' viewBox='0 0 56 98'%3E%3Cpath fill='none' stroke='%23FCA311' stroke-width='1.2' d='M28 0l28 16.3v32.7L28 65.3 0 49V16.3L28 0zm0 98l28-16.3V49L28 32.7 0 49v32.7L28 98z'/%3E%3C/svg%3E");
    }

    .quote-emblem {
      font-size: 2.2rem;
      margin-bottom: 0.75rem;
    }

    .corporate-quote-box blockquote {
      font-family: var(--font-display);
      font-size: 1.38rem;
      line-height: 1.75;
      color: var(--gold-light);
      margin-bottom: 1.25rem;
    }

    .quote-author {
      display: flex;
      flex-direction: column;
      border-top: 1px solid rgba(252, 163, 17, 0.28);
      padding-top: 0.85rem;
    }

    .quote-author span {
      font-size: 0.84rem;
      color: #E5E5E5;
    }

    .curated-tabs {
      display: flex;
      gap: 0.55rem;
      flex-wrap: wrap;
      margin-bottom: 1.5rem;
    }

    .curated-tab-btn {
      display: inline-flex;
      align-items: center;
      gap: 0.4rem;
      background: var(--bg-card);
      border: 1.5px solid var(--border-color);
      color: var(--obsidian);
      padding: 0.48rem 1rem;
      border-radius: 999px;
      font-size: 0.85rem;
      font-weight: 800;
      cursor: pointer;
      transition: var(--transition);
    }

    .curated-tab-btn:hover {
      border-color: var(--gold-primary);
      transform: translateY(-2px);
    }

    .curated-tab-btn.active {
      background: linear-gradient(145deg, var(--obsidian-soft), var(--obsidian));
      color: var(--gold-bright);
      border-color: var(--gold-bright);
      box-shadow: var(--shadow-gold);
    }

    .curated-actions {
      display: inline-flex;
      align-items: center;
      gap: 0.35rem;
    }

    .curated-view-btn {
      width: 32px;
      height: 32px;
      border-radius: 50%;
      border: 1.5px solid var(--border-gold);
      display: inline-flex;
      align-items: center;
      justify-content: center;
      font-weight: 800;
      color: var(--obsidian);
      transition: var(--transition);
    }

    .curated-view-btn:hover {
      background: var(--obsidian);
      color: var(--gold-bright);
      border-color: var(--obsidian);
    }

    .journey-strip {
      position: relative;
      overflow: hidden;
      background:
        radial-gradient(circle at 20% 25%, rgba(252, 163, 17, 0.16) 0%, transparent 45%),
        linear-gradient(145deg, #000000 0%, #14213D 55%, #000000 100%);
      color: #FFFFFF;
      padding: 3.75rem 0;
      border-top: 2px solid var(--gold-primary);
      border-bottom: 2px solid var(--gold-primary);
    }

    .journey-header {
      text-align: center;
      margin-bottom: 2.25rem;
    }

    .journey-header h2 {
      font-family: var(--font-display);
      font-size: 2.15rem;
      font-weight: 700;
      color: #FFFFFF;
    }

    .journey-grid {
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      gap: 1.5rem;
    }

    .journey-card {
      background: rgba(255, 255, 255, 0.03);
      border: 1px solid rgba(252, 163, 17, 0.22);
      border-radius: 20px;
      padding: 1.65rem 1.35rem;
      text-align: right;
      transition: var(--transition);
    }

    .journey-card:hover {
      transform: translateY(-4px);
      background: rgba(252, 163, 17, 0.08);
      border-color: #FCA311;
    }

    .journey-num-display {
      font-family: var(--font-display);
      font-size: 2.25rem;
      font-weight: 700;
      color: #FCA311;
      line-height: 1;
      padding-bottom: 0.75rem;
      margin-bottom: 0.85rem;
      border-bottom: 1px solid rgba(252, 163, 17, 0.25);
    }

    .journey-card h3 {
      font-size: 1.04rem;
      font-weight: 800;
      margin-bottom: 0.45rem;
      color: #FFFFFF;
    }

    .journey-card p {
      font-size: 0.84rem;
      color: #E5E5E5;
      line-height: 1.65;
    }

    .curated-grid {
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      gap: 1.25rem;
    }

    .curated-card {
      background: #FFFFFF;
      border: 1.5px solid #E5E5E5;
      border-radius: var(--radius-lg);
      overflow: hidden;
      box-shadow: var(--shadow-sm);
      display: flex;
      flex-direction: column;
      transition: var(--transition-fluid);
    }

    .curated-card:hover {
      transform: translateY(-7px) scale(1.01);
      border-color: #FCA311;
      box-shadow: var(--shadow-lg), 0 0 24px rgba(252, 163, 17, 0.18);
    }

    .curated-media {
      position: relative;
      height: 210px;
      background: radial-gradient(circle at 50% 45%, #FFFFFF 0%, #E5E5E5 100%);
      border-bottom: 1px solid #E5E5E5;
      overflow: hidden;
      display: block;
    }

    .curated-media img {
      width: 100%;
      height: 100%;
      object-fit: contain;
      padding: 0.75rem;
      transition: transform 0.5s cubic-bezier(0.22, 1, 0.36, 1);
    }

    .curated-card:hover .curated-media img {
      transform: scale(1.08);
    }

    .curated-badge {
      position: absolute;
      top: 0.7rem;
      right: 0.7rem;
      z-index: 2;
      background: linear-gradient(135deg, var(--gold-bright), var(--gold-primary));
      color: var(--obsidian);
      font-size: 0.72rem;
      font-weight: 800;
      padding: 0.2rem 0.65rem;
      border-radius: 999px;
      box-shadow: 0 4px 10px rgba(0, 0, 0, 0.14);
    }

    .curated-body {
      padding: 1.1rem;
      display: flex;
      flex-direction: column;
      flex: 1;
    }

    .curated-cat {
      font-size: 0.74rem;
      font-weight: 700;
      color: var(--gold-dark);
      margin-bottom: 0.25rem;
    }

    .curated-title {
      font-size: 1rem;
      font-weight: 800;
      color: var(--obsidian);
      line-height: 1.4;
      margin-bottom: 0.9rem;
      flex: 1;
    }

    .curated-footer {
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: 0.5rem;
      padding-top: 0.75rem;
      border-top: 1px dashed var(--border-color);
    }

    .curated-price {
      font-size: 1.15rem;
      font-weight: 900;
      color: var(--obsidian);
    }

    .curated-price small {
      font-size: 0.75rem;
      color: var(--gold-dark);
    }

    .curated-add-btn {
      background: #FCA311;
      color: #000000;
      border: 1px solid rgba(255, 255, 255, 0.65);
      padding: 0.45rem 0.9rem;
      border-radius: 999px;
      font-size: 0.8rem;
      font-weight: 800;
      cursor: pointer;
      transition: var(--transition);
    }

    .curated-add-btn:hover {
      transform: translateY(-2px);
      box-shadow: var(--shadow-gold);
    }

    .curated-add-btn.added {
      background: #14213D;
      color: #FCA311;
      border-color: #FCA311;
    }

    .sectors-grid {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 1.5rem;
    }

    .sector-card {
      background: var(--bg-card);
      border: 1px solid var(--border-color);
      border-radius: var(--radius-lg);
      overflow: hidden;
      box-shadow: var(--shadow-sm);
      transition: var(--transition);
      display: flex;
      flex-direction: column;
    }

    .sector-featured {
      grid-column: span 2;
      display: grid;
      grid-template-columns: 1.05fr 1fr;
    }

    .sector-featured .sector-img-wrap {
      height: 100%;
      min-height: 260px;
    }

    .sector-card:hover {
      transform: translateY(-5px);
      border-color: var(--gold-primary);
      box-shadow: var(--shadow-lg);
    }

    .sector-img-wrap {
      position: relative;
      height: 195px;
      background: var(--obsidian-soft);
      overflow: hidden;
    }

    .sector-img-wrap img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      transition: transform 0.55s cubic-bezier(0.22, 1, 0.36, 1);
    }

    .sector-card:hover .sector-img-wrap img {
      transform: scale(1.06);
    }

    .sector-body {
      padding: 1.25rem;
      display: flex;
      flex-direction: column;
      flex: 1;
    }

    .sector-body h3 {
      font-size: 1.12rem;
      font-weight: 800;
      color: var(--obsidian);
      margin-bottom: 0.45rem;
    }

    .sector-body p {
      font-size: 0.88rem;
      color: var(--text-secondary);
      flex: 1;
      margin-bottom: 1rem;
    }

    .sector-actions {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding-top: 0.75rem;
      border-top: 1px solid var(--border-color);
      font-size: 0.85rem;
      font-weight: 800;
    }

    .sector-link {
      color: var(--text-secondary);
    }

    .sector-shop-link {
      color: #000000;
      background: #E5E5E5;
      border: 1px solid #14213D;
      padding: 0.28rem 0.75rem;
      border-radius: 999px;
      transition: var(--transition);
    }

    .sector-shop-link:hover {
      background: #FCA311;
      border-color: #FCA311;
      box-shadow: var(--shadow-gold);
    }

    .services-preview-grid {
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      gap: 1.25rem;
    }

    .service-card {
      position: relative;
      overflow: hidden;
      background: var(--bg-card);
      border: 1.5px solid var(--border-color);
      border-radius: var(--radius-md);
      padding: 1.55rem;
      box-shadow: var(--shadow-sm);
      transition: var(--transition);
    }

    .service-card::before {
      content: '';
      position: absolute;
      top: 0;
      right: 0;
      left: 0;
      height: 3px;
      background: linear-gradient(90deg, var(--gold-primary), var(--gold-bright));
      transform: scaleX(0);
      transform-origin: right;
      transition: transform 0.35s ease;
    }

    .service-card:hover {
      transform: translateY(-5px);
      border-color: var(--gold-primary);
      box-shadow: var(--shadow-md);
    }

    .service-card:hover::before {
      transform: scaleX(1);
    }

    .service-top-meta {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 0.5rem;
      margin-bottom: 0.9rem;
      padding-bottom: 0.65rem;
      border-bottom: 1px solid var(--border-color);
    }

    .service-idx {
      font-family: var(--font-display);
      font-size: 1.5rem;
      font-weight: 700;
      color: var(--gold-primary);
      line-height: 1;
    }

    .service-audience {
      display: inline-block;
      font-size: 0.74rem;
      font-weight: 700;
      color: var(--gold-dark);
      background: var(--bg-alt);
      padding: 0.18rem 0.65rem;
      border-radius: 999px;
    }

    .service-card h3 {
      font-size: 1.05rem;
      font-weight: 800;
      margin-bottom: 0.5rem;
      color: var(--obsidian);
    }

    .service-card p {
      font-size: 0.86rem;
      color: var(--text-secondary);
    }

    .cta-bridge {
      background: linear-gradient(135deg, var(--obsidian) 0%, var(--obsidian-soft) 100%);
      color: #FFFFFF;
      padding: 3.25rem 0;
      border-top: 2px solid var(--gold-primary);
    }

    .cta-bridge-inner {
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: 2rem;
      flex-wrap: wrap;
    }

    .cta-bridge h2 {
      font-size: 1.7rem;
      font-weight: 900;
      margin-bottom: 0.45rem;
    }

    .cta-bridge p {
      color: #E5E5E5;
      max-width: 620px;
    }

    .cta-bridge-actions {
      display: flex;
      gap: 0.85rem;
      flex-wrap: wrap;
    }

    @media (max-width: 1024px) {
      .corp-hero-grid,
      .about-preview-grid {
        grid-template-columns: minmax(0, 1fr);
      }
      .hero-studio-stage {
        min-height: auto;
        flex-direction: column;
        padding-bottom: 0.5rem;
      }
      .studio-jar-canvas {
        width: min(360px, 100%);
        height: auto;
        aspect-ratio: 465 / 500;
        margin: 0 auto 0.75rem;
      }
      .studio-jar-base-shadow {
        bottom: 7%;
      }
      .connector-svg,
      .hero-scroll-cue {
        display: none;
      }
      .floating-glass-card {
        position: static;
        width: 100%;
        max-width: 100%;
        margin-top: 0.65rem;
      }
      .curated-grid,
      .journey-grid,
      .services-preview-grid,
      .sectors-grid {
        grid-template-columns: repeat(2, 1fr);
      }
      .sector-featured {
        grid-column: span 2;
      }
    }

    @media (max-width: 640px) {
      .corp-hero {
        padding: 6.25rem 0 2.75rem;
      }
      .corp-hero-grid {
        gap: 1.5rem;
      }
      .corp-hero h1 {
        font-size: 2.15rem;
      }
      .corp-hero h1 span {
        font-size: 1.95rem;
      }
      .corp-lead {
        font-size: 0.95rem;
        margin-bottom: 1.35rem;
      }
      .hero-metrics-row {
        grid-template-columns: repeat(2, 1fr);
        gap: 1rem;
        margin-top: 1.6rem;
        margin-bottom: 1.35rem;
      }
      .hero-metric-item:nth-child(2) {
        border-left: none;
        padding-left: 0;
      }
      .hero-latest-card {
        max-width: 100%;
      }
      .studio-jar-canvas {
        width: min(320px, 100%);
      }
      .studio-jar-frame {
        width: 63%;
        margin-top: 0;
      }
      .curated-grid,
      .journey-grid,
      .sectors-grid,
      .services-preview-grid {
        grid-template-columns: 1fr;
      }
      .sector-featured {
        grid-column: span 1;
        display: flex;
        flex-direction: column;
      }
      .sector-featured .sector-img-wrap {
        min-height: 195px;
        height: 195px;
      }
      .corporate-quote-box {
        padding: 1.5rem;
      }
      .corporate-quote-box blockquote {
        font-size: 1.15rem;
      }
      .cta-bridge {
        padding: 2.25rem 0;
      }
      .cta-bridge h2 {
        font-size: 1.35rem;
      }
    }

    @media (max-width: 480px) {
      .corp-hero-actions,
      .cta-bridge-actions {
        flex-direction: column;
        align-items: stretch;
        width: 100%;
      }
      .corp-hero-actions > a,
      .cta-bridge-actions > a {
        width: 100%;
        justify-content: center;
      }
      .latest-card-body span {
        white-space: normal;
      }
    }
  `]
})
export class HomeComponent {
  readonly catalog = inject(CatalogService);
  private readonly cart = inject(CartService);

  readonly journeySteps = [
    {
      num: '01',
      icon: '🐝',
      title: 'المناحل الجبلية والوديان',
      desc: 'رعي طبيعي في أودية دوعن وعصيم وجبال اليمن الغنية بأشجار السدر والزهور البرية.'
    },
    {
      num: '02',
      icon: '🏺',
      title: 'الفرز البارد الخام',
      desc: 'استخلاص تقليدي بدون بسترة حرارية للحفاظ على الإنزيمات الحيوية وحبوب اللقاح.'
    },
    {
      num: '03',
      icon: '🔬',
      title: 'الفحص والتوثيق المخبري',
      desc: 'اختبار كل قطفة للتأكد من النقاء ومطابقة المواصفات القياسية المعتمدة.'
    },
    {
      num: '04',
      icon: '🌍',
      title: 'التغليف الملكي والتوريد',
      desc: 'تعبئة فاخرة تحفظ الخواص العلاجية وتلبي طلبات الأفراد والتجار والتصدير الدولي.'
    }
  ];

  readonly curatedCategory = signal<CategoryId>('honey');
  readonly featuredProducts = computed(() =>
    this.catalog.products
      .filter((p) => p.category === this.curatedCategory())
      .slice(0, 4)
  );
  readonly justAddedCode = signal<string | null>(null);

  quickAdd(product: Product): void {
    this.cart.addItem(product, 1);
    this.justAddedCode.set(product.code);
    setTimeout(() => {
      if (this.justAddedCode() === product.code) {
        this.justAddedCode.set(null);
      }
    }, 1400);
  }
}
