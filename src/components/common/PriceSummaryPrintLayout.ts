import type { Variant } from '../../data/variants'
import type { FeatureItem } from '../../data/features'

export function printSummaryLayout(
    selectedVariant: Variant,
    selectedFeatures: string[],
    featuresData: FeatureItem[]
) {
    const date = new Date().toLocaleDateString('en-GB', {
        day: '2-digit', month: 'long', year: 'numeric'
    })

    const selectedItems = featuresData.filter(f => selectedFeatures.includes(f.id))
    const featuresTotal = selectedItems.reduce((sum, f) => sum + f.price, 0)
    const finalPrice = selectedVariant.price + featuresTotal

    const featuresHTML = selectedItems.length > 0
        ? selectedItems.map(f => `
            <tr>
              <td style="padding:8px 12px;color:#333;font-size:13px;border-bottom:1px solid #f0f0f0;">${f.name}</td>
              <td style="padding:8px 12px;color:#E8001D;font-size:13px;text-align:right;border-bottom:1px solid #f0f0f0;font-family:monospace;">+€${f.price.toLocaleString()}</td>
            </tr>`).join('')
        : `<tr><td colspan="2" style="padding:8px 12px;color:#aaa;font-size:12px;font-style:italic;">No options selected</td></tr>`

    const printWindow = window.open('', '_blank', 'width=800,height=900')
    if (!printWindow) return

    printWindow.document.write(`
      <!DOCTYPE html>
      <html>
      <head>
        <title>Citroën Configuration Summary</title>
        <meta charset="UTF-8"/>
        <style>
          * { margin:0; padding:0; box-sizing:border-box; }
          body { font-family:'Helvetica Neue',Arial,sans-serif; background:#fff; color:#111; padding:40px; }
          @media print { body { padding:20px; } .no-print { display:none; } }
        </style>
      </head>
      <body>
        <div style="display:flex;justify-content:space-between;align-items:flex-start;padding-bottom:24px;border-bottom:3px solid #E8001D;margin-bottom:28px;">
          <div>
            <svg width="36" height="26" viewBox="0 0 28 20" fill="none" style="margin-bottom:8px;">
              <path d="M2 10 L8 2 L14 10 L12 10 L8 4 L4 10 Z" fill="#E8001D"/>
              <path d="M2 18 L8 10 L14 18 L12 18 L8 12 L4 18 Z" fill="#E8001D"/>
              <path d="M14 10 L20 2 L26 10 L24 10 L20 4 L16 10 Z" fill="#E8001D"/>
              <path d="M14 18 L20 10 L26 18 L24 18 L20 12 L16 18 Z" fill="#E8001D"/>
            </svg>
            <div style="font-size:22px;font-weight:800;letter-spacing:0.15em;color:#111;">CITROËN</div>
            <div style="font-size:12px;color:#888;letter-spacing:0.1em;margin-top:2px;">VEHICLE CONFIGURATION SUMMARY</div>
          </div>
          <div style="text-align:right;">
            <div style="font-size:11px;color:#aaa;">Generated on</div>
            <div style="font-size:13px;color:#333;font-weight:600;">${date}</div>
          </div>
        </div>

        <div style="margin-bottom:28px;">
          <div style="font-size:10px;font-weight:700;letter-spacing:0.18em;color:#E8001D;text-transform:uppercase;margin-bottom:12px;">Selected Variant</div>
          <div style="background:#f9f9f9;border:1px solid #eee;border-radius:6px;padding:16px 20px;">
            <div style="display:flex;justify-content:space-between;align-items:center;">
              <div>
                <div style="font-size:20px;font-weight:800;color:#111;">${selectedVariant.name}</div>
                <div style="font-size:12px;color:#888;margin-top:2px;">${selectedVariant.transmission} · ${selectedVariant.fuel} · ${selectedVariant.seats}</div>
              </div>
              <div style="font-size:22px;font-weight:800;color:#111;">€${selectedVariant.price.toLocaleString()}</div>
            </div>
          </div>
        </div>

        <div style="margin-bottom:28px;">
          <div style="font-size:10px;font-weight:700;letter-spacing:0.18em;color:#E8001D;text-transform:uppercase;margin-bottom:12px;">Engine & Specifications</div>
          <table style="width:100%;border-collapse:collapse;background:#f9f9f9;border:1px solid #eee;border-radius:6px;overflow:hidden;">
            <tr><td style="padding:7px 12px;color:#888;font-size:12px;border-bottom:1px solid #f5f5f5;">Transmission</td><td style="padding:7px 12px;color:#222;font-size:12px;font-weight:600;text-align:right;border-bottom:1px solid #f5f5f5;">${selectedVariant.transmission}</td></tr>
            <tr><td style="padding:7px 12px;color:#888;font-size:12px;border-bottom:1px solid #f5f5f5;">Fuel Type</td><td style="padding:7px 12px;color:#222;font-size:12px;font-weight:600;text-align:right;border-bottom:1px solid #f5f5f5;">${selectedVariant.fuel}</td></tr>
            <tr><td style="padding:7px 12px;color:#888;font-size:12px;border-bottom:1px solid #f5f5f5;">Cabin Layout</td><td style="padding:7px 12px;color:#222;font-size:12px;font-weight:600;text-align:right;border-bottom:1px solid #f5f5f5;">${selectedVariant.seats}</td></tr>
            <tr><td style="padding:7px 12px;color:#888;font-size:12px;">Variant</td><td style="padding:7px 12px;color:#222;font-size:12px;font-weight:600;text-align:right;">${selectedVariant.subtitle}</td></tr>
          </table>
        </div>

        <div style="margin-bottom:28px;">
          <div style="font-size:10px;font-weight:700;letter-spacing:0.18em;color:#E8001D;text-transform:uppercase;margin-bottom:12px;">Selected Options & Add-ons</div>
          <table style="width:100%;border-collapse:collapse;background:#f9f9f9;border:1px solid #eee;border-radius:6px;overflow:hidden;">${featuresHTML}</table>
        </div>

        <div style="margin-bottom:32px;">
          <div style="font-size:10px;font-weight:700;letter-spacing:0.18em;color:#E8001D;text-transform:uppercase;margin-bottom:12px;">Price Breakdown</div>
          <div style="background:#f9f9f9;border:1px solid #eee;border-radius:6px;padding:16px 20px;">
            <div style="display:flex;justify-content:space-between;padding:6px 0;border-bottom:1px solid #eee;">
              <span style="color:#666;font-size:13px;">Base price (${selectedVariant.name})</span>
              <span style="color:#333;font-family:monospace;font-size:13px;">€${selectedVariant.price.toLocaleString()}</span>
            </div>
            ${featuresTotal > 0 ? `
            <div style="display:flex;justify-content:space-between;padding:6px 0;border-bottom:1px solid #eee;">
              <span style="color:#666;font-size:13px;">Selected options (${selectedItems.length})</span>
              <span style="color:#E8001D;font-family:monospace;font-size:13px;">+€${featuresTotal.toLocaleString()}</span>
            </div>` : ''}
            <div style="display:flex;justify-content:space-between;padding:12px 0 4px;">
              <span style="font-size:15px;font-weight:800;color:#111;">TOTAL</span>
              <span style="font-size:22px;font-weight:800;color:#111;">€${finalPrice.toLocaleString()}</span>
            </div>
          </div>
        </div>

        <div style="border-top:1px solid #eee;padding-top:16px;">
          <div style="font-size:10px;color:#bbb;">This document is for reference only. Contact your nearest Citroën dealer for confirmed pricing.</div>
        </div>

        <div class="no-print" style="margin-top:32px;text-align:center;">
          <button onclick="window.print();window.close();"
            style="background:#E8001D;color:#fff;border:none;padding:12px 40px;font-size:13px;font-weight:700;letter-spacing:0.1em;cursor:pointer;border-radius:4px;">
            PRINT / SAVE AS PDF
          </button>
        </div>
      </body>
      </html>
    `)
    printWindow.document.close()
    printWindow.focus()
}