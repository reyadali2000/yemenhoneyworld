import { Component, HostListener, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { CartService } from '../../services/cart.service';
import { CatalogService } from '../../services/catalog.service';

@Component({
  selector: 'app-cart-drawer',
  standalone: true,
  imports: [FormsModule],
  template: `
    @if (cart.isDrawerOpen()) {
      <div
        class="cart-drawer-backdrop"
        (click)="cart.closeDrawer()"
        aria-hidden="true"
      ></div>

      <aside
        class="cart-drawer-panel"
        role="dialog"
        aria-modal="true"
        aria-label="سلة الطلبات الجانبية"
      >
        <!-- رأس السلة الجانبية -->
        <header class="drawer-header">
          <div class="drawer-title-group">
            <span class="drawer-bag-icon" aria-hidden="true">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <circle cx="8" cy="21" r="1"/><circle cx="19" cy="21" r="1"/><path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12"/>
              </svg>
            </span>
            <div>
              <h2>سلة الطلبات</h2>
              <span class="drawer-sub">{{ cart.totalCount() }} أصناف مختارة</span>
            </div>
          </div>

          <button
            type="button"
            class="drawer-close-btn"
            (click)="cart.closeDrawer()"
            aria-label="إغلاق السلة"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <path d="M18 6 6 18"/><path d="m6 6 12 12"/>
            </svg>
          </button>
        </header>

        <!-- محتوى السلة -->
        @if (cart.items().length === 0) {
          <div class="drawer-empty">
            <div class="drawer-empty-icon" aria-hidden="true">
              <svg width="42" height="42" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
                <circle cx="8" cy="21" r="1"/><circle cx="19" cy="21" r="1"/><path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12"/>
              </svg>
            </div>
            <h3>سلة الطلبات فارغة حالياً</h3>
            <p>تصفح منتجات المتجر وأضف الأصناف المناسبة لإتمام طلبك عبر واتساب.</p>
            <button type="button" class="drawer-primary-btn" (click)="goToShop()">
              تصفح المتجر الإلكتروني
            </button>
          </div>
        } @else {
          <div class="drawer-items-scroll">
            @for (entry of cart.items(); track entry.product.code) {
              <article class="drawer-item-card">
                <img
                  [src]="entry.product.image"
                  [alt]="entry.product.name"
                  class="drawer-item-img"
                  (click)="goToProduct(entry.product.code)"
                />

                <div class="drawer-item-main">
                  <div class="drawer-item-top">
                    <button
                      type="button"
                      class="drawer-item-title"
                      (click)="goToProduct(entry.product.code)"
                    >
                      {{ entry.product.name }}
                    </button>
                    <button
                      type="button"
                      class="drawer-remove-btn"
                      (click)="cart.removeItem(entry.product.code)"
                      aria-label="حذف الصنف"
                      title="حذف الصنف"
                    >
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                        <path d="M3 6h18"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6"/><path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/>
                      </svg>
                    </button>
                  </div>

                  <span class="drawer-item-meta">
                    {{ entry.product.unit }} •
                    {{ catalog.formatPrice(entry.product.price) }}
                    {{ entry.product.price ? catalog.siteConfig.currency : '' }}
                  </span>

                  <div class="drawer-item-bottom">
                    <div class="drawer-qty-stepper">
                      <button
                        type="button"
                        (click)="cart.updateQuantity(entry.product.code, -1)"
                        aria-label="إنقاص الكمية"
                      >−</button>
                      <span>{{ entry.quantity }}</span>
                      <button
                        type="button"
                        (click)="cart.updateQuantity(entry.product.code, 1)"
                        aria-label="زيادة الكمية"
                      >+</button>
                    </div>

                    <strong class="drawer-line-total">
                      {{
                        entry.product.price
                          ? catalog.formatPrice(entry.product.price * entry.quantity) + ' ' + catalog.siteConfig.currency
                          : 'حسب الطلب'
                      }}
                    </strong>
                  </div>
                </div>
              </article>
            }

            <div class="drawer-list-footer">
              <button type="button" class="drawer-clear-btn" (click)="cart.clearCart()">
                إفراغ السلة
              </button>
            </div>
          </div>

          <!-- تذييل الإرسال والملخص -->
          <footer class="drawer-footer">
            <button
              type="button"
              class="drawer-customer-toggle"
              (click)="showCustomerForm.set(!showCustomerForm())"
            >
              <span>{{ showCustomerForm() ? 'إخفاء بيانات التوصيل' : '+ إضافة بيانات العميل والتوصيل (اختياري)' }}</span>
              <span class="toggle-chevron" [class.open]="showCustomerForm()" aria-hidden="true">▾</span>
            </button>

            @if (showCustomerForm()) {
              <div class="drawer-customer-fields">
                <div class="drawer-fields-row">
                  <input type="text" [(ngModel)]="customer.name" placeholder="الاسم الكريم" />
                  <input type="text" dir="ltr" [(ngModel)]="customer.phone" placeholder="رقم الجوال" />
                </div>
                <input type="text" [(ngModel)]="customer.address" placeholder="المدينة / العنوان" />
                <input type="text" [(ngModel)]="customer.notes" placeholder="ملاحظات إضافية (اختياري)" />
              </div>
            }

            <div class="drawer-summary-row">
              <span>الإجمالي التقديري</span>
              <strong>
                {{ catalog.formatPrice(cart.totalPrice()) }} {{ catalog.siteConfig.currency }}
              </strong>
            </div>
            @if (cart.hasUnpricedItems()) {
              <p class="drawer-unpriced-note">* توجد أصناف تُسعّر حسب الطلب عند التواصل.</p>
            }

            <button type="button" class="drawer-whatsapp-btn" (click)="sendToWhatsApp()">
              <span>إرسال الطلب عبر واتساب</span>
              <span dir="ltr" class="drawer-wa-num">({{ catalog.siteConfig.contact.whatsappDisplay }})</span>
            </button>
          </footer>
        }
      </aside>
    }
  `,
  styles: [`
    .cart-drawer-backdrop {
      position: fixed;
      inset: 0;
      z-index: 1300;
      background: rgba(0, 0, 0, 0.45);
      backdrop-filter: blur(6px);
      -webkit-backdrop-filter: blur(6px);
      animation: fadeOverlay 0.22s ease-out;
    }

    .cart-drawer-panel {
      position: fixed;
      top: 0.75rem;
      bottom: 0.75rem;
      left: 0.75rem;
      width: min(450px, calc(100vw - 1.5rem));
      z-index: 1310;
      display: flex;
      flex-direction: column;
      border-radius: 26px;
      background: rgba(255, 255, 255, 0.94);
      backdrop-filter: blur(26px) saturate(165%);
      -webkit-backdrop-filter: blur(26px) saturate(165%);
      border: 1px solid #E5E5E5;
      box-shadow:
        0 24px 60px rgba(0, 0, 0, 0.22),
        inset 0 1px 0 #FFFFFF;
      color: #000000;
      overflow: hidden;
      animation: slideInLeft 0.28s cubic-bezier(0.16, 1, 0.3, 1);
    }

    @keyframes fadeOverlay {
      from { opacity: 0; }
      to { opacity: 1; }
    }

    @keyframes slideInLeft {
      from {
        opacity: 0;
        transform: translateX(-28px);
      }
      to {
        opacity: 1;
        transform: translateX(0);
      }
    }

    .drawer-header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 1.05rem 1.2rem;
      border-bottom: 1px solid #E5E5E5;
      background: #FFFFFF;
    }

    .drawer-title-group {
      display: flex;
      align-items: center;
      gap: 0.75rem;
    }

    .drawer-bag-icon {
      width: 40px;
      height: 40px;
      border-radius: 12px;
      background: #FCA311;
      color: #000000;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      flex-shrink: 0;
    }

    .drawer-header h2 {
      font-family: var(--font-display);
      font-size: 1.08rem;
      font-weight: 800;
      color: #000000;
      line-height: 1.2;
    }

    .drawer-sub {
      font-size: 0.76rem;
      font-weight: 600;
      color: rgba(20, 33, 61, 0.72);
    }

    .drawer-close-btn {
      width: 36px;
      height: 36px;
      border-radius: 50%;
      border: 1px solid #E5E5E5;
      background: #FFFFFF;
      color: #000000;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      transition: var(--transition);
    }

    .drawer-close-btn:hover {
      background: #000000;
      border-color: #000000;
      color: #FCA311;
    }

    .drawer-empty {
      flex: 1;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      text-align: center;
      padding: 2.25rem 1.5rem;
      gap: 0.75rem;
    }

    .drawer-empty-icon {
      width: 72px;
      height: 72px;
      border-radius: 50%;
      background: rgba(229, 229, 229, 0.55);
      color: #14213D;
      display: flex;
      align-items: center;
      justify-content: center;
      margin-bottom: 0.25rem;
    }

    .drawer-empty h3 {
      font-size: 1.05rem;
      font-weight: 800;
      color: #000000;
    }

    .drawer-empty p {
      font-size: 0.85rem;
      color: rgba(20, 33, 61, 0.75);
      max-width: 280px;
      line-height: 1.65;
    }

    .drawer-primary-btn {
      margin-top: 0.45rem;
      background: #FCA311;
      color: #000000;
      border: none;
      padding: 0.78rem 1.45rem;
      border-radius: 999px;
      font-weight: 800;
      font-size: 0.9rem;
      cursor: pointer;
      transition: var(--transition);
    }

    .drawer-primary-btn:hover {
      transform: translateY(-2px);
      box-shadow: 0 10px 24px rgba(252, 163, 17, 0.3);
    }

    .drawer-items-scroll {
      flex: 1;
      overflow-y: auto;
      padding: 0.95rem 1.15rem;
      display: flex;
      flex-direction: column;
      gap: 0.75rem;
    }

    .drawer-item-card {
      display: grid;
      grid-template-columns: 62px 1fr;
      gap: 0.8rem;
      padding: 0.75rem;
      border-radius: 16px;
      background: #FFFFFF;
      border: 1px solid #E5E5E5;
      box-shadow: 0 6px 16px rgba(20, 33, 61, 0.04);
      align-items: center;
    }

    .drawer-item-img {
      width: 62px;
      height: 62px;
      border-radius: 12px;
      object-fit: contain;
      background: #FFFFFF;
      border: 1px solid #E5E5E5;
      padding: 3px;
      cursor: pointer;
    }

    .drawer-item-main {
      min-width: 0;
      display: flex;
      flex-direction: column;
      gap: 0.25rem;
    }

    .drawer-item-top {
      display: flex;
      align-items: flex-start;
      justify-content: space-between;
      gap: 0.4rem;
    }

    .drawer-item-title {
      background: transparent;
      border: none;
      padding: 0;
      text-align: right;
      font-size: 0.88rem;
      font-weight: 800;
      color: #000000;
      line-height: 1.35;
      cursor: pointer;
    }

    .drawer-item-title:hover {
      color: #FCA311;
    }

    .drawer-remove-btn {
      background: transparent;
      border: none;
      color: rgba(20, 33, 61, 0.55);
      padding: 0.15rem;
      cursor: pointer;
      flex-shrink: 0;
      transition: var(--transition);
    }

    .drawer-remove-btn:hover {
      color: #000000;
    }

    .drawer-item-meta {
      font-size: 0.74rem;
      color: rgba(20, 33, 61, 0.72);
      font-weight: 600;
    }

    .drawer-item-bottom {
      display: flex;
      align-items: center;
      justify-content: space-between;
      margin-top: 0.25rem;
    }

    .drawer-qty-stepper {
      display: inline-flex;
      align-items: center;
      border: 1px solid #E5E5E5;
      border-radius: 999px;
      background: rgba(229, 229, 229, 0.35);
      overflow: hidden;
    }

    .drawer-qty-stepper button {
      width: 28px;
      height: 26px;
      border: none;
      background: transparent;
      font-weight: 900;
      font-size: 0.92rem;
      color: #000000;
      cursor: pointer;
    }

    .drawer-qty-stepper button:hover {
      background: #FCA311;
    }

    .drawer-qty-stepper span {
      min-width: 24px;
      text-align: center;
      font-size: 0.82rem;
      font-weight: 800;
      color: #000000;
    }

    .drawer-line-total {
      font-size: 0.86rem;
      font-weight: 900;
      color: #14213D;
    }

    .drawer-list-footer {
      display: flex;
      justify-content: flex-end;
      padding-top: 0.15rem;
    }

    .drawer-clear-btn {
      background: transparent;
      border: none;
      color: rgba(20, 33, 61, 0.72);
      font-size: 0.78rem;
      font-weight: 700;
      text-decoration: underline;
      cursor: pointer;
    }

    .drawer-clear-btn:hover {
      color: #000000;
    }

    .drawer-footer {
      padding: 0.95rem 1.2rem 1.15rem;
      border-top: 1px solid #E5E5E5;
      background: #FFFFFF;
      display: flex;
      flex-direction: column;
      gap: 0.65rem;
    }

    .drawer-customer-toggle {
      display: flex;
      align-items: center;
      justify-content: space-between;
      width: 100%;
      padding: 0.48rem 0.75rem;
      border-radius: 12px;
      border: 1px solid #E5E5E5;
      background: rgba(229, 229, 229, 0.35);
      color: #14213D;
      font-size: 0.78rem;
      font-weight: 700;
      cursor: pointer;
    }

    .toggle-chevron {
      transition: transform 0.2s ease;
    }

    .toggle-chevron.open {
      transform: rotate(180deg);
    }

    .drawer-customer-fields {
      display: flex;
      flex-direction: column;
      gap: 0.45rem;
    }

    .drawer-fields-row {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 0.45rem;
    }

    .drawer-customer-fields input {
      width: 100%;
      padding: 0.5rem 0.75rem;
      border-radius: 10px;
      border: 1px solid #E5E5E5;
      background: #FFFFFF;
      font-size: 0.82rem;
      color: #000000;
    }

    .drawer-customer-fields input:focus {
      outline: none;
      border-color: #FCA311;
    }

    .drawer-summary-row {
      display: flex;
      align-items: center;
      justify-content: space-between;
      font-size: 0.92rem;
      color: #14213D;
    }

    .drawer-summary-row strong {
      font-size: 1.18rem;
      font-weight: 900;
      color: #000000;
    }

    .drawer-unpriced-note {
      font-size: 0.74rem;
      color: rgba(20, 33, 61, 0.72);
    }

    .drawer-whatsapp-btn {
      width: 100%;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 0.4rem;
      flex-wrap: wrap;
      background: #FCA311;
      color: #000000;
      border: none;
      padding: 0.88rem 1rem;
      border-radius: 999px;
      font-size: 0.92rem;
      font-weight: 800;
      cursor: pointer;
      box-shadow: 0 8px 22px rgba(252, 163, 17, 0.28);
      transition: var(--transition);
    }

    .drawer-whatsapp-btn:hover {
      background: #14213D;
      color: #FCA311;
    }

    .drawer-wa-num {
      font-size: 0.82rem;
      font-weight: 700;
    }

    @media (max-width: 540px) {
      .cart-drawer-panel {
        top: 0.5rem;
        bottom: 0.5rem;
        left: 0.5rem;
        right: 0.5rem;
        width: auto;
        border-radius: 22px;
      }
      .drawer-fields-row {
        grid-template-columns: 1fr;
      }
    }
  `]
})
export class CartDrawerComponent {
  readonly cart = inject(CartService);
  readonly catalog = inject(CatalogService);
  private readonly router = inject(Router);

  readonly showCustomerForm = signal<boolean>(false);

  customer = {
    name: '',
    phone: '',
    address: '',
    notes: ''
  };

  @HostListener('document:keydown.escape')
  onEscape(): void {
    if (this.cart.isDrawerOpen()) {
      this.cart.closeDrawer();
    }
  }

  goToShop(): void {
    this.cart.closeDrawer();
    this.router.navigate(['/shop']);
  }

  goToProduct(code: string): void {
    this.cart.closeDrawer();
    this.router.navigate(['/shop/product', code]);
  }

  sendToWhatsApp(): void {
    const url = this.cart.buildWhatsAppOrderUrl(this.customer);
    window.open(url, '_blank', 'noopener');
  }
}
