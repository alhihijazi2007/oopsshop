import React, { useEffect, useRef, useState } from 'react';
import { COPY } from '../data/oopsExperience';
import { ShopProduct } from '../data/products';
import { StoreSettings } from '../store/shopStore';

export interface CartEntry {
  product: ShopProduct;
  qty: number;
}

interface RequestBagDialogProps {
  open: boolean;
  entries: CartEntry[];
  settings: StoreSettings;
  onClose: () => void;
  onAdjustQty: (productId: string, delta: number) => void;
}

export const RequestBagDialog: React.FC<RequestBagDialogProps> = ({
  open,
  entries,
  settings,
  onClose,
  onAdjustQty,
}) => {
  const dialogRef = useRef<HTMLDialogElement | null>(null);
  const [note, setNote] = useState('');
  const t = COPY.cart;

  useEffect(() => {
    const dlg = dialogRef.current;
    if (!dlg) return;
    if (open && !dlg.open) {
      dlg.showModal();
    } else if (!open && dlg.open) {
      dlg.close();
    }
  }, [open]);

  const handleBackdropClick = (e: React.MouseEvent<HTMLDialogElement>) => {
    const dlg = dialogRef.current;
    if (!dlg) return;
    const rect = dlg.getBoundingClientRect();
    const inside =
      e.clientX >= rect.left &&
      e.clientX <= rect.right &&
      e.clientY >= rect.top &&
      e.clientY <= rect.bottom;
    if (!inside) {
      onClose();
    }
  };

  const pricedTotal = entries.reduce(
    (sum, e) => sum + (e.product.price ? e.product.price * e.qty : 0),
    0
  );

  const buildWhatsappLink = () => {
    const lines = entries.map((entry, idx) => {
      const priceText =
        entry.product.price !== undefined
          ? ` — $${(entry.product.price * entry.qty).toFixed(2)}`
          : '';
      return `${idx + 1}. ${entry.product.name} (${entry.product.tag}) × ${entry.qty}${priceText}`;
    });
    const text = `Hi OOPS Shop! I'd love to order these items from your website:\n\n${lines.join(
      '\n'
    )}${pricedTotal > 0 ? `\n\nSubtotal (priced items): $${pricedTotal.toFixed(2)}` : ''}${
      note.trim() ? `\n\nNotes: ${note.trim()}` : ''
    }\n\nDelivery in Lebanon.`;
    return `https://wa.me/${settings.whatsappNumber}?text=${encodeURIComponent(text)}`;
  };

  return (
    <dialog
      ref={dialogRef}
      id="cart"
      className="oops-dialog"
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
      onClick={handleBackdropClick}
    >
      <div className="p-5 sm:p-7 flex flex-col h-full">
        <div className="flex items-baseline justify-between gap-4 pb-5 border-b-2 border-[#C8296B]">
          <h2 className="font-anton text-[44px] sm:text-[52px] text-[#C8296B] leading-none">
            {t.title}
          </h2>
          <button
            type="button"
            onClick={onClose}
            className="font-anton-label text-[#C8296B] underline underline-offset-4 cursor-pointer bg-transparent border-0"
          >
            {t.close}
          </button>
        </div>

        <div className="flex-1 overflow-y-auto py-5 space-y-4">
          {entries.length === 0 ? (
            <div className="py-10 space-y-4">
              <p className="font-serif-italic text-[21px] leading-[1.35] text-[#C8296B]">
                {t.empty}
              </p>
              <img
                src="/images/oops-logo-sticker.png"
                alt="OOPS"
                className="w-36 h-auto object-contain opacity-90 pt-2"
              />
            </div>
          ) : (
            <>
              {entries.map((entry) => (
                <div
                  key={entry.product.id}
                  className="pb-4 border-b-2 border-[#C8296B] flex items-center gap-3.5"
                >
                  <img
                    src={entry.product.image}
                    alt={entry.product.name}
                    className="w-16 h-16 rounded-xl object-cover shrink-0 bg-[#EFE3D5]"
                  />

                  <div className="flex-1 min-w-0">
                    <p className="font-luxury-title text-[20px] font-semibold text-[#7D1442] leading-tight">
                      {entry.product.name}
                    </p>
                    <p className="font-luxury-kicker text-[10px] text-[#C8296B] mt-1">
                      {entry.product.tag}
                    </p>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => onAdjustQty(entry.product.id, -1)}
                      aria-label="Decrease"
                      className="w-9 h-9 rounded-full border-2 border-[#C8296B] text-[#C8296B] font-anton text-lg flex items-center justify-center hover:bg-[#C8296B] hover:text-[#F5E6D3] transition-colors cursor-pointer"
                    >
                      −
                    </button>
                    <span className="font-anton-label text-[#C8296B] min-w-[18px] text-center">
                      {entry.qty}
                    </span>
                    <button
                      type="button"
                      onClick={() => onAdjustQty(entry.product.id, 1)}
                      aria-label="Increase"
                      className="w-9 h-9 rounded-full border-2 border-[#C8296B] text-[#C8296B] font-anton text-lg flex items-center justify-center hover:bg-[#C8296B] hover:text-[#F5E6D3] transition-colors cursor-pointer"
                    >
                      +
                    </button>
                  </div>
                </div>
              ))}

              <div className="pt-2">
                <textarea
                  rows={3}
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  placeholder={t.notePlaceholder}
                  className="w-full rounded-2xl bg-[#FBF2E6] border-2 border-[#C8296B]/40 focus:border-[#C8296B] focus:outline-none p-3.5 text-sm font-luxury-body text-[#7D1442] placeholder:text-[#7D1442]/55 resize-none"
                />
              </div>
            </>
          )}
        </div>

        <div className="pt-5 border-t-2 border-[#C8296B] space-y-3">
          {pricedTotal > 0 && (
            <div className="flex items-baseline justify-between">
              <span className="font-luxury-kicker text-[11px] text-[#7D1442]">SUBTOTAL</span>
              <span className="font-luxury-title text-[28px] font-semibold text-[#C8296B] tabular-nums">
                ${pricedTotal.toFixed(2)}
              </span>
            </div>
          )}
          <p className="font-luxury-body text-[13px] leading-relaxed text-[#7D1442]/85">
            {t.hint}
          </p>
          <a
            href={
              entries.length > 0
                ? buildWhatsappLink()
                : `https://wa.me/${settings.whatsappNumber}`
            }
            target="_blank"
            rel="noreferrer"
            className="oops-btn rose w-full"
          >
            Order via WhatsApp · {settings.phoneDisplay}
          </a>
        </div>
      </div>
    </dialog>
  );
};
