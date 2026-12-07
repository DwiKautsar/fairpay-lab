import fs from 'node:fs';
import path from 'node:path';
import {
  GUIDE_DATA_SUPPORT,
  GUIDE_DEVELOPERS,
  GUIDE_FEATURES,
  GUIDE_INTRO,
  GUIDE_LECTURER,
  GUIDE_META,
  GUIDE_MODULES,
  GUIDE_QUICK_STEPS,
  GUIDE_READING_RULE,
} from '../src/lib/guideContent';

const BRAND_LOGO_F_PATH =
  'M 306.50 476.50 C 310.10 478.90, 316.97 477.25, 321.25 477.25 C 322.28 477.25, 324.60 476.80, 325.50 477.25 C 326.71 477.85, 328.83 477.50, 330.25 477.50 C 333.83 477.50, 337.42 477.50, 341.00 477.50 C 347.53 477.50, 353.74 477.25, 360.25 477.25 C 362.07 477.25, 366.16 476.45, 367.75 477.25 C 369.01 477.88, 371.27 477.50, 372.75 477.50 C 377.04 477.50, 381.95 478.02, 385.75 476.75 C 388.43 471.38, 387.57 464.36, 390.25 459.00 C 390.81 457.87, 390.19 456.11, 390.75 455.00 C 392.86 450.78, 392.39 445.46, 394.50 441.25 C 394.98 440.29, 394.28 438.70, 394.75 437.75 C 396.86 433.54, 396.40 428.20, 398.50 424.00 C 398.95 423.11, 398.31 421.63, 398.75 420.75 C 400.89 416.47, 400.36 411.03, 402.50 406.75 C 402.98 405.79, 402.28 404.20, 402.75 403.25 C 403.62 401.52, 403.64 399.47, 404.50 397.75 C 404.94 396.86, 404.31 395.38, 404.75 394.50 C 405.65 392.70, 405.60 390.55, 406.50 388.75 C 406.87 388.00, 406.38 386.75, 406.75 386.00 C 407.58 384.34, 407.67 382.42, 408.50 380.75 C 408.98 379.79, 408.28 378.20, 408.75 377.25 C 409.76 375.23, 409.75 372.75, 410.75 370.75 C 411.36 369.53, 412.16 368.44, 412.75 367.25 C 413.71 365.32, 415.68 363.32, 417.25 361.75 C 419.80 359.20, 422.51 357.25, 425.50 355.75 C 427.36 354.82, 429.62 354.69, 431.50 353.75 C 432.17 353.42, 433.33 354.08, 434.00 353.75 C 435.69 352.91, 439.03 353.50, 441.00 353.50 C 449.10 353.50, 459.22 354.89, 466.00 351.50 C 468.42 350.29, 471.26 347.99, 472.50 345.50 C 473.15 344.20, 475.04 343.42, 475.75 342.00 C 476.33 340.84, 478.33 339.83, 479.00 338.50 C 480.15 336.19, 483.53 334.70, 484.75 332.25 C 486.69 328.38, 492.48 325.80, 494.50 321.75 C 495.15 320.45, 497.19 319.62, 497.75 318.50 C 498.37 317.26, 500.12 316.51, 500.75 315.25 C 501.63 313.48, 504.02 311.48, 505.50 310.00 C 506.35 309.15, 507.97 308.06, 508.50 307.00 C 509.80 304.40, 513.12 301.88, 515.25 299.75 C 518.75 296.25, 522.17 291.61, 525.75 288.75 C 520.54 287.01, 512.71 288.25, 507.00 288.25 C 493.75 288.25, 480.50 288.25, 467.25 288.25 C 453.75 288.25, 440.25 288.25, 426.75 288.25 C 423.17 288.25, 419.58 288.25, 416.00 288.25 C 414.58 288.25, 412.46 287.90, 411.25 288.50 C 409.86 289.19, 407.67 288.29, 406.25 289.00 C 405.32 289.47, 403.68 288.53, 402.75 289.00 C 401.80 289.47, 400.70 289.52, 399.75 290.00 C 398.94 290.41, 397.57 289.84, 396.75 290.25 C 395.29 290.98, 393.73 291.26, 392.25 292.00 C 391.70 292.28, 390.80 291.98, 390.25 292.25 C 387.94 293.40, 385.29 293.86, 383.00 295.00 C 379.33 296.83, 375.91 299.17, 372.25 301.00 C 370.61 301.82, 369.37 303.44, 367.75 304.25 C 365.65 305.30, 364.37 307.94, 362.25 309.00 C 359.76 310.24, 355.45 314.84, 354.25 317.25 C 352.48 320.79, 348.75 323.24, 347.00 326.75 C 345.18 330.38, 343.07 333.85, 341.25 337.50 C 339.55 340.89, 338.96 344.83, 337.25 348.25 C 336.91 348.94, 337.34 350.07, 337.00 350.75 C 334.96 354.84, 335.29 359.93, 333.25 364.00 C 332.45 365.61, 332.83 367.84, 332.00 369.50 C 331.14 371.22, 331.85 373.80, 331.00 375.50 C 327.63 382.24, 328.62 391.01, 325.25 397.75 C 324.81 398.63, 325.44 400.12, 325.00 401.00 C 321.70 407.61, 322.55 416.14, 319.25 422.75 C 318.81 423.64, 319.44 425.12, 319.00 426.00 C 316.96 430.08, 317.29 435.18, 315.25 439.25 C 314.81 440.13, 315.44 441.61, 315.00 442.50 C 314.20 444.11, 314.05 445.90, 313.25 447.50 C 312.84 448.32, 313.41 449.69, 313.00 450.50 C 312.20 452.10, 312.05 453.91, 311.25 455.50 C 310.81 456.38, 311.44 457.87, 311.00 458.75 C 310.20 460.36, 310.05 462.16, 309.25 463.75 C 308.77 464.71, 309.47 466.30, 309.00 467.25 C 307.55 470.15, 307.53 473.42, 306.50 476.50 Z';

const BRAND_LOGO_F2_PATH =
  'M 295.50 327.75 C 300.22 325.39, 303.51 319.87, 308.25 317.50 C 309.24 317.01, 310.10 315.32, 311.25 314.75 C 313.06 313.84, 314.21 311.64, 316.00 310.75 C 318.15 309.67, 319.35 306.82, 321.50 305.75 C 322.82 305.09, 323.66 303.42, 325.00 302.75 C 330.09 300.21, 333.42 294.04, 338.50 291.50 C 340.25 290.62, 341.55 287.72, 343.50 286.75 C 347.55 284.73, 350.19 279.78, 354.25 277.75 C 355.05 277.35, 355.45 276.15, 356.25 275.75 C 360.81 273.47, 363.60 268.07, 368.25 265.75 C 369.63 265.06, 370.37 263.19, 371.75 262.50 C 375.46 260.64, 377.76 255.87, 381.50 254.00 C 383.59 252.95, 385.14 250.81, 387.25 249.75 C 392.01 247.37, 396.27 244.12, 401.00 241.75 C 405.01 239.74, 409.49 238.76, 413.50 236.75 C 416.19 235.40, 419.77 235.86, 422.50 234.50 C 422.97 234.27, 423.78 234.73, 424.25 234.50 C 427.60 232.82, 432.41 234.42, 435.75 232.75 C 437.08 232.09, 440.48 232.75, 442.00 232.75 C 447.42 232.75, 452.00 233.00, 457.50 233.00 C 470.79 233.00, 485.50 232.75, 499.25 232.75 C 508.36 232.75, 517.11 232.75, 526.50 232.75 C 529.07 232.75, 533.78 233.61, 536.00 232.50 C 536.53 232.23, 537.47 232.77, 538.00 232.50 C 541.65 230.67, 546.59 231.33, 550.25 229.50 C 551.78 228.74, 553.51 228.49, 555.00 227.75 C 558.84 225.83, 562.41 223.42, 566.25 221.50 C 570.96 219.14, 575.46 214.54, 579.25 210.75 C 580.70 209.30, 582.51 206.37, 584.25 205.50 C 585.74 204.76, 587.98 201.29, 588.75 199.75 C 589.64 197.96, 591.61 196.79, 592.50 195.00 C 593.81 192.37, 595.45 189.85, 596.75 187.25 C 597.86 185.04, 599.40 183.19, 600.50 181.00 C 602.10 177.80, 602.89 174.22, 604.50 171.00 C 605.62 168.77, 605.39 165.72, 606.50 163.50 C 607.45 161.61, 608.25 159.22, 608.25 157.25 C 603.11 156.39, 597.10 157.00, 591.75 157.00 C 581.25 157.00, 570.75 157.00, 560.25 157.00 C 527.67 157.00, 495.08 157.00, 462.50 157.00 C 450.08 157.00, 437.67 157.00, 425.25 157.00 C 421.75 157.00, 418.25 157.00, 414.75 157.00 C 413.78 157.00, 411.60 156.58, 410.75 157.00 C 407.67 158.54, 403.34 157.45, 400.25 159.00 C 399.52 159.37, 398.23 158.63, 397.50 159.00 C 395.28 160.11, 392.42 159.91, 390.25 161.00 C 385.52 163.37, 380.24 164.63, 375.50 167.00 C 371.93 168.79, 368.81 171.47, 365.25 173.25 C 363.48 174.13, 362.14 176.05, 360.25 177.00 C 358.04 178.11, 356.53 181.23, 354.50 182.25 C 352.09 183.45, 348.06 187.88, 347.00 190.00 C 345.62 192.75, 342.64 194.22, 341.25 197.00 C 339.58 200.34, 336.92 203.16, 335.25 206.50 C 333.18 210.64, 331.32 214.85, 329.25 219.00 C 328.12 221.26, 328.12 224.25, 327.00 226.50 C 323.37 233.77, 322.88 242.48, 319.25 249.75 C 318.91 250.44, 319.34 251.57, 319.00 252.25 C 318.30 253.64, 317.94 255.12, 317.25 256.50 C 316.94 257.12, 317.31 258.14, 317.00 258.75 C 314.37 264.02, 313.89 270.23, 311.25 275.50 C 310.91 276.19, 311.34 277.32, 311.00 278.00 C 310.34 279.33, 309.91 280.67, 309.25 282.00 C 308.91 282.69, 309.34 283.82, 309.00 284.50 C 305.71 291.07, 305.28 298.94, 302.00 305.50 C 301.31 306.89, 301.69 308.88, 301.00 310.25 C 299.35 313.54, 298.89 317.23, 297.25 320.50 C 296.94 321.12, 297.31 322.14, 297.00 322.75 C 296.17 324.41, 295.50 326.04, 295.50 327.75 Z';

const BRAND_LOGO_P_PATH =
  'M 524.75 290.00 C 528.02 289.46, 531.75 290.00, 535.00 290.00 C 540.55 290.00, 546.53 289.75, 552.25 289.75 C 570.42 289.75, 588.58 289.75, 606.75 289.75 C 618.61 289.75, 633.32 287.79, 643.25 292.75 C 649.35 295.80, 654.02 301.04, 657.00 307.00 C 657.98 308.96, 657.79 311.57, 658.75 313.50 C 659.27 314.54, 659.58 319.59, 659.00 320.75 C 657.84 323.07, 658.16 326.17, 657.00 328.50 C 655.93 330.64, 654.58 332.59, 653.50 334.75 C 652.59 336.58, 650.14 340.06, 648.25 341.00 C 647.45 341.40, 647.05 342.60, 646.25 343.00 C 644.05 344.10, 642.20 345.90, 640.00 347.00 C 637.71 348.15, 635.05 348.60, 632.75 349.75 C 631.26 350.49, 628.98 349.76, 627.50 350.50 C 625.77 351.37, 623.07 351.00, 621.00 351.00 C 616.42 351.00, 611.83 351.00, 607.25 351.00 C 587.67 351.00, 568.08 351.00, 548.50 351.00 C 540.08 351.00, 531.67 351.00, 523.25 351.00 C 520.37 351.00, 516.66 350.54, 514.25 351.75 C 513.43 352.16, 512.06 351.59, 511.25 352.00 C 509.38 352.93, 507.09 353.08, 505.25 354.00 C 503.31 354.97, 501.44 356.03, 499.50 357.00 C 496.29 358.61, 493.99 362.13, 490.75 363.75 C 489.14 364.56, 486.74 368.01, 486.00 369.50 C 484.92 371.66, 483.07 373.35, 482.00 375.50 C 480.86 377.77, 480.14 380.22, 479.00 382.50 C 477.83 384.83, 478.17 387.91, 477.00 390.25 C 476.66 390.93, 477.09 392.06, 476.75 392.75 C 475.86 394.54, 475.89 396.72, 475.00 398.50 C 474.66 399.18, 475.10 400.31, 474.75 401.00 C 473.89 402.73, 473.86 404.78, 473.00 406.50 C 472.62 407.25, 473.13 408.49, 472.75 409.25 C 471.69 411.36, 472.04 414.17, 471.00 416.25 C 470.24 417.76, 470.49 419.76, 469.75 421.25 C 466.99 426.77, 467.77 433.97, 465.00 439.50 C 464.63 440.25, 465.13 441.50, 464.75 442.25 C 463.22 445.32, 463.53 449.19, 462.00 452.25 C 460.32 455.61, 460.95 460.11, 459.25 463.50 C 458.72 464.55, 459.28 466.20, 458.75 467.25 C 455.53 473.68, 456.47 482.06, 453.25 488.50 C 452.44 490.12, 452.83 492.34, 452.00 494.00 C 451.15 495.70, 451.85 498.30, 451.00 500.00 C 449.99 502.02, 450.01 504.49, 449.00 506.50 C 448.63 507.25, 449.13 508.50, 448.75 509.25 C 448.00 510.74, 447.73 512.38, 448.00 514.00 C 449.61 514.27, 452.23 514.51, 453.75 513.75 C 454.95 513.15, 457.05 514.35, 458.25 513.75 C 459.05 513.35, 460.23 513.89, 461.00 513.50 C 463.18 512.41, 466.03 512.86, 468.25 511.75 C 469.00 511.38, 470.25 511.87, 471.00 511.50 C 472.58 510.71, 474.40 510.55, 476.00 509.75 C 478.82 508.34, 482.41 508.17, 485.25 506.75 C 490.38 504.19, 495.36 501.32, 500.50 498.75 C 503.81 497.09, 506.17 493.67, 509.50 492.00 C 512.98 490.26, 516.10 486.40, 519.00 483.50 C 527.30 475.20, 533.63 466.00, 538.50 456.25 C 541.04 451.16, 541.97 445.30, 544.50 440.25 C 545.84 437.56, 545.39 433.97, 546.75 431.25 C 547.16 430.44, 546.59 429.07, 547.00 428.25 C 548.45 425.34, 548.29 420.61, 552.00 418.75 C 554.14 417.68, 556.41 417.04, 558.50 416.00 C 559.45 415.52, 561.91 416.00, 563.00 416.00 C 566.75 416.00, 570.50 416.00, 574.25 416.00 C 586.42 416.00, 598.58 416.00, 610.75 416.00 C 620.63 416.00, 630.79 415.75, 640.50 415.75 C 643.94 415.75, 649.09 416.45, 652.00 415.00 C 652.89 414.56, 654.37 415.19, 655.25 414.75 C 656.74 414.01, 658.81 414.47, 660.25 413.75 C 663.59 412.08, 667.91 412.42, 671.25 410.75 C 676.04 408.35, 681.44 407.15, 686.25 404.75 C 689.20 403.28, 691.78 401.24, 694.75 399.75 C 699.60 397.32, 703.59 392.95, 708.50 390.50 C 710.48 389.51, 711.52 386.74, 713.50 385.75 C 715.12 384.94, 718.89 381.46, 719.75 379.75 C 721.62 376.00, 725.88 373.48, 727.75 369.75 C 729.07 367.12, 731.18 364.89, 732.50 362.25 C 734.56 358.14, 736.70 354.11, 738.75 350.00 C 741.13 345.24, 741.12 339.25, 743.50 334.50 C 744.23 333.03, 743.76 330.99, 744.50 329.50 C 745.63 327.23, 743.88 323.50, 745.00 321.25 C 745.77 319.72, 745.77 313.78, 745.00 312.25 C 744.61 311.48, 745.15 310.30, 744.75 309.50 C 744.07 308.15, 745.18 305.86, 744.50 304.50 C 743.91 303.32, 744.32 301.64, 743.75 300.50 C 742.11 297.23, 742.38 293.02, 740.75 289.75 C 737.96 284.18, 735.56 278.37, 732.75 272.75 C 731.06 269.38, 727.69 266.88, 726.00 263.50 C 725.21 261.92, 723.04 261.08, 722.25 259.50 C 721.52 258.04, 718.96 255.48, 717.50 254.75 C 715.55 253.77, 714.45 251.23, 712.50 250.25 C 708.97 248.48, 706.00 245.50, 702.50 243.75 C 697.61 241.31, 692.83 238.91, 688.00 236.50 C 684.32 234.66, 679.67 234.84, 676.00 233.00 C 674.35 232.17, 671.92 232.83, 670.25 232.00 C 669.58 231.67, 668.42 232.33, 667.75 232.00 C 664.90 230.57, 659.85 230.75, 656.50 230.75 C 655.26 230.75, 653.55 230.48, 652.50 231.00 C 650.91 231.80, 646.82 231.00, 645.00 231.00 C 638.63 231.00, 632.58 231.00, 626.25 231.00 C 616.62 231.00, 607.76 231.00, 598.00 231.00 C 594.03 231.00, 589.08 230.34, 585.75 232.00 C 585.14 232.31, 584.12 231.94, 583.50 232.25 C 580.91 233.54, 578.36 234.95, 575.75 236.25 C 573.75 237.25, 572.49 239.76, 571.00 241.25 C 569.59 242.66, 567.36 244.29, 566.50 246.00 C 565.35 248.30, 561.73 249.79, 560.50 252.25 C 559.24 254.76, 555.35 256.56, 554.00 259.25 C 552.82 261.60, 549.24 262.76, 548.00 265.25 C 546.98 267.29, 544.03 268.44, 543.00 270.50 C 542.18 272.14, 539.83 273.09, 539.00 274.75 C 537.71 277.33, 534.35 279.90, 532.25 282.00 C 530.69 283.56, 528.87 286.81, 527.00 287.75 C 526.56 287.97, 524.78 287.72, 524.50 288.00 C 524.41 288.09, 525.81 288.37, 526.00 288.75 C 526.25 289.26, 524.97 289.78, 524.75 290.00 Z';

function logoSvg(variant: 'color' | 'white', widthPx: number): string {
  const heightPx = Math.round((widthPx * 362) / 456);
  const fFill = variant === 'color' ? '#0B2F79' : '#FFFFFF';
  const pFill = variant === 'color' ? '#1055ED' : '#FFFFFF';
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="292 154 456 362" width="${widthPx}" height="${heightPx}" fill="none" style="display:block;flex-shrink:0;">
    <path d="${BRAND_LOGO_F_PATH}" fill="${fFill}"/>
    <path d="${BRAND_LOGO_F2_PATH}" fill="${fFill}"/>
    <path d="${BRAND_LOGO_P_PATH}" fill="${pFill}" fill-rule="evenodd"/>
  </svg>`;
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function loadShotDataUri(name: string): string {
  const shotPath = path.resolve(process.cwd(), '.playwright-cli/app-shots', `${name}.jpg`);
  if (!fs.existsSync(shotPath)) return '';
  return `data:image/jpeg;base64,${fs.readFileSync(shotPath).toString('base64')}`;
}

function browserFrame(src: string, caption: string, urlLabel: string, imgMaxHeightPx?: number): string {
  if (!src) return '';
  const maxHStyle = imgMaxHeightPx ? `max-height:${imgMaxHeightPx}px;object-fit:cover;object-position:top center;` : '';
  return `
    <figure class="shot-frame">
      <div class="shot-chrome">
        <div class="shot-dots">
          <span></span><span></span><span></span>
        </div>
        <div class="shot-url mono">${escapeHtml(urlLabel)}</div>
        <div class="shot-tag mono">TAMPILAN ASLI</div>
      </div>
      <img src="${src}" alt="${escapeHtml(caption)}" style="display:block;width:100%;height:auto;${maxHStyle}" />
      ${caption ? `<figcaption class="shot-caption">${escapeHtml(caption)}</figcaption>` : ''}
    </figure>
  `;
}

function pageHeader(pageLabel: string): string {
  return `
    <header class="page-header">
      <div class="header-brand">
        ${logoSvg('color', 25)}
        <div class="header-brand-text">
          <span class="header-brand-name">FairPay</span>
          <span class="header-brand-dot">&middot;</span>
          <span class="header-brand-sub">Buku Panduan Pengguna</span>
        </div>
      </div>
      <div class="header-page-pill">${escapeHtml(pageLabel)}</div>
    </header>
  `;
}

function pageFooter(pageNumber: number): string {
  return `
    <footer class="page-footer">
      <span>&copy; 2026 ${escapeHtml(GUIDE_META.groupName)} &middot; ${escapeHtml(GUIDE_META.productName)} ${escapeHtml(GUIDE_META.productTagline)}</span>
      <span class="footer-page-num">Halaman ${pageNumber} dari ${GUIDE_META.pageCount}</span>
    </footer>
  `;
}

const patternPath = path.resolve(
  process.cwd(),
  'public/assets/aistudio/pattern-fairpay_ce12d3c6.svg'
);
const patternDataUri = fs.existsSync(patternPath)
  ? `data:image/svg+xml;base64,${fs.readFileSync(patternPath).toString('base64')}`
  : '';

const shots = {
  ringkasan: loadShotDataUri('ringkasan'),
  normalitas: loadShotDataUri('normalitas'),
  homogenitas: loadShotDataUri('homogenitas'),
  linearitas: loadShotDataUri('linearitas'),
  simulasi: loadShotDataUri('simulasi'),
  filter: loadShotDataUri('filter'),
};

const modRingkasan = GUIDE_MODULES[0];
const modNormalitas = GUIDE_MODULES[1];
const modHomogenitas = GUIDE_MODULES[2];
const modLinearitas = GUIDE_MODULES[3];
const modSimulasi = GUIDE_MODULES[4];

const html = `<!doctype html>
<html lang="id">
<head>
  <meta charset="UTF-8" />
  <title>Buku Panduan Pengguna FairPay</title>
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500;600;700&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap" rel="stylesheet" />
  <style>
    @page {
      size: A4 portrait;
      margin: 0;
    }

    * {
      box-sizing: border-box;
      -webkit-print-color-adjust: exact !important;
      print-color-adjust: exact !important;
    }

    html, body {
      margin: 0;
      padding: 0;
      background: #FFFFFF;
      color: #0F172A;
      font-family: 'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, sans-serif;
    }

    .page {
      width: 210mm;
      height: 297mm;
      position: relative;
      overflow: hidden;
      display: flex;
      flex-direction: column;
      background: #FFFFFF;
      page-break-after: always;
      break-after: page;
    }

    .page:last-child {
      page-break-after: auto;
      break-after: auto;
    }

    .mono {
      font-family: 'JetBrains Mono', ui-monospace, monospace;
    }

    /* ================= BROWSER SCREENSHOT FRAME ================= */
    .shot-frame {
      margin: 0;
      border-radius: 13px;
      overflow: hidden;
      border: 1px solid #D5E2F6;
      background: #FFFFFF;
      box-shadow: 0 10px 24px -10px rgba(12, 43, 126, 0.16), 0 2px 6px rgba(12, 43, 126, 0.06);
    }

    .shot-chrome {
      height: 22px;
      padding: 0 10px;
      background: #F4F7FD;
      border-bottom: 1px solid #E2EAF7;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
    }

    .shot-dots {
      display: flex;
      align-items: center;
      gap: 4px;
    }

    .shot-dots span {
      width: 6px;
      height: 6px;
      border-radius: 999px;
      background: #CBD5E1;
    }

    .shot-dots span:nth-child(1) { background: #F87171; }
    .shot-dots span:nth-child(2) { background: #FBBF24; }
    .shot-dots span:nth-child(3) { background: #34D399; }

    .shot-url {
      font-size: 8.5px;
      color: #64748B;
      background: #FFFFFF;
      border: 1px solid #E2EAF7;
      border-radius: 999px;
      padding: 1.5px 10px;
    }

    .shot-tag {
      font-size: 8px;
      font-weight: 700;
      letter-spacing: 0.08em;
      color: #1562FF;
    }

    .shot-caption {
      padding: 7px 11px;
      background: #F8FAFF;
      border-top: 1px solid #E6EEF9;
      font-size: 10.2px;
      line-height: 1.45;
      color: #475569;
      font-weight: 500;
    }

    /* ================= PAGE 1: COVER ================= */
    .cover-hero {
      position: relative;
      height: 128mm;
      padding: 15mm 18mm 14mm 18mm;
      background: linear-gradient(148deg, #091D59 0%, #0C2B7E 54%, #1549BE 100%);
      color: #FFFFFF;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      overflow: hidden;
    }

    .cover-pattern {
      position: absolute;
      inset: 0;
      width: 100%;
      height: 100%;
      object-fit: cover;
      opacity: 0.065;
      filter: brightness(0) invert(1);
      pointer-events: none;
    }

    .cover-orb {
      position: absolute;
      right: -34mm;
      bottom: -34mm;
      width: 100mm;
      height: 100mm;
      border-radius: 999px;
      border: 16mm solid rgba(255, 255, 255, 0.06);
      pointer-events: none;
    }

    .cover-top {
      position: relative;
      z-index: 2;
      display: flex;
      align-items: center;
      justify-content: space-between;
    }

    .cover-brand {
      display: flex;
      align-items: center;
      gap: 11px;
    }

    .cover-brand-name {
      font-size: 22px;
      font-weight: 800;
      letter-spacing: -0.025em;
      line-height: 1.05;
    }

    .cover-brand-sub {
      font-size: 9px;
      letter-spacing: 0.16em;
      text-transform: uppercase;
      color: #A8C5FF;
      margin-top: 3px;
    }

    .cover-edition {
      font-size: 9.5px;
      font-weight: 600;
      letter-spacing: 0.12em;
      text-transform: uppercase;
      color: #DBEAFE;
      background: rgba(255, 255, 255, 0.1);
      border: 1px solid rgba(255, 255, 255, 0.2);
      padding: 5px 11px;
      border-radius: 999px;
    }

    .cover-main {
      position: relative;
      z-index: 2;
      max-width: 158mm;
    }

    .cover-eyebrow {
      font-size: 10px;
      font-weight: 600;
      letter-spacing: 0.16em;
      text-transform: uppercase;
      color: #93C5FD;
      margin-bottom: 9px;
    }

    .cover-title {
      margin: 0;
      font-size: 38px;
      font-weight: 800;
      line-height: 1.1;
      letter-spacing: -0.03em;
      color: #FFFFFF;
    }

    .cover-subtitle {
      margin: 12px 0 0 0;
      font-size: 13.5px;
      line-height: 1.62;
      color: #DCE8FF;
      max-width: 138mm;
      font-weight: 400;
    }

    .cover-body {
      flex: 1;
      padding: 9mm 18mm 10mm 18mm;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      gap: 12px;
      background: #FFFFFF;
    }

    .section-eyebrow {
      font-size: 9.5px;
      font-weight: 700;
      letter-spacing: 0.14em;
      text-transform: uppercase;
      color: #1562FF;
    }

    .toc-grid {
      margin-top: 8px;
      display: grid;
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: 9px;
    }

    .toc-card {
      border: 1px solid #E2EAF7;
      background: #F8FAFF;
      border-radius: 12px;
      padding: 10px 13px;
      display: flex;
      flex-direction: column;
      gap: 3px;
    }

    .toc-head {
      display: flex;
      align-items: center;
      justify-content: space-between;
    }

    .toc-num {
      font-size: 10px;
      font-weight: 700;
      color: #1562FF;
      background: #E6F0FF;
      padding: 2px 7px;
      border-radius: 5px;
    }

    .toc-page {
      font-size: 10px;
      font-weight: 600;
      color: #64748B;
    }

    .toc-title {
      font-size: 12.5px;
      font-weight: 700;
      color: #0B1221;
      margin-top: 2px;
    }

    .toc-desc {
      font-size: 10.6px;
      line-height: 1.45;
      color: #475569;
      margin: 0;
    }

    .cover-footer {
      border-top: 1px solid #E6EDF8;
      padding-top: 10px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      font-size: 10.5px;
      color: #475569;
    }

    .cover-footer-left {
      display: flex;
      align-items: center;
      gap: 9px;
    }

    .cover-footer-strong {
      font-weight: 700;
      color: #0B1221;
    }

    /* ================= INNER PAGES SHELL ================= */
    .page-header {
      padding: 10mm 16mm 4.5mm 16mm;
      border-bottom: 1px solid #E8EEF8;
      display: flex;
      align-items: center;
      justify-content: space-between;
      flex-shrink: 0;
    }

    .header-brand {
      display: flex;
      align-items: center;
      gap: 8px;
    }

    .header-brand-text {
      display: flex;
      align-items: center;
      gap: 6px;
      font-size: 11.5px;
    }

    .header-brand-name {
      font-weight: 800;
      color: #0B1221;
      letter-spacing: -0.02em;
    }

    .header-brand-dot {
      color: #CBD5E1;
    }

    .header-brand-sub {
      color: #64748B;
      font-weight: 500;
    }

    .header-page-pill {
      font-family: 'JetBrains Mono', monospace;
      font-size: 9px;
      font-weight: 600;
      letter-spacing: 0.1em;
      color: #1562FF;
      background: #EEF4FF;
      border: 1px solid #D9E7FF;
      padding: 3.5px 9px;
      border-radius: 999px;
      text-transform: uppercase;
    }

    .page-content {
      flex: 1;
      padding: 7.5mm 16mm 6.5mm 16mm;
      display: flex;
      flex-direction: column;
      gap: 13px;
    }

    .page-footer {
      padding: 4.5mm 16mm 9mm 16mm;
      border-top: 1px solid #E8EEF8;
      display: flex;
      align-items: center;
      justify-content: space-between;
      font-size: 9.8px;
      color: #64748B;
      flex-shrink: 0;
    }

    .footer-page-num {
      font-family: 'JetBrains Mono', monospace;
      font-weight: 600;
      color: #0C2B7E;
    }

    .h1-section {
      margin: 3px 0 0 0;
      font-size: 21px;
      font-weight: 800;
      letter-spacing: -0.025em;
      color: #0B1221;
      line-height: 1.18;
    }

    .lead-text {
      margin: 5px 0 0 0;
      font-size: 11.8px;
      line-height: 1.58;
      color: #475569;
    }

    /* ================= PAGE 2 COMPONENTS ================= */
    .intro-box {
      border-radius: 13px;
      border: 1px solid #DCE7FA;
      background: linear-gradient(180deg, #F7FAFF 0%, #FFFFFF 100%);
      padding: 12px 15px;
      border-left: 4px solid #1562FF;
    }

    .intro-box p {
      margin: 0;
      font-size: 11.5px;
      line-height: 1.62;
      color: #1E293B;
    }

    .steps-row {
      display: grid;
      grid-template-columns: repeat(3, minmax(0, 1fr));
      gap: 10px;
    }

    .step-mini {
      border: 1px solid #E5ECF7;
      background: #FFFFFF;
      border-radius: 12px;
      padding: 11px 12px;
    }

    .step-badge {
      width: 26px;
      height: 26px;
      border-radius: 8px;
      background: #0C2B7E;
      color: #FFFFFF;
      font-family: 'JetBrains Mono', monospace;
      font-size: 10.5px;
      font-weight: 700;
      display: inline-flex;
      align-items: center;
      justify-content: center;
    }

    .step-title {
      margin: 7px 0 0 0;
      font-size: 12.2px;
      font-weight: 700;
      color: #0B1221;
      line-height: 1.3;
    }

    .step-desc {
      margin: 4px 0 0 0;
      font-size: 10.5px;
      line-height: 1.52;
      color: #475569;
    }

    .two-col {
      display: grid;
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: 10px;
    }

    .info-card {
      border-radius: 12px;
      border: 1px solid #E2EAF7;
      background: #F8FAFF;
      padding: 11px 13px;
    }

    .info-card-title {
      margin: 0;
      font-size: 12px;
      font-weight: 700;
      color: #0C2B7E;
    }

    .info-card-body {
      margin: 4px 0 0 0;
      font-size: 10.6px;
      line-height: 1.52;
      color: #475569;
    }

    /* ================= PAGE 3 & 4 MODULES + SHOTS ================= */
    .module-card {
      border: 1px solid #E2EAF7;
      border-radius: 13px;
      background: #FFFFFF;
      padding: 11px 14px;
      display: flex;
      flex-direction: column;
      gap: 6px;
    }

    .module-top {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
    }

    .module-title-wrap {
      display: flex;
      align-items: center;
      gap: 8px;
    }

    .module-num {
      font-family: 'JetBrains Mono', monospace;
      font-size: 10px;
      font-weight: 700;
      color: #FFFFFF;
      background: #1562FF;
      padding: 2.5px 7px;
      border-radius: 6px;
    }

    .module-name {
      margin: 0;
      font-size: 14px;
      font-weight: 800;
      color: #0B1221;
      letter-spacing: -0.015em;
    }

    .module-sub {
      font-family: 'JetBrains Mono', monospace;
      font-size: 9.2px;
      font-weight: 600;
      color: #0C2B7E;
      background: #EEF4FF;
      border: 1px solid #D8E6FF;
      padding: 3px 8px;
      border-radius: 999px;
    }

    .module-desc {
      margin: 0;
      font-size: 11px;
      line-height: 1.54;
      color: #334155;
    }

    .module-tip {
      border-radius: 8px;
      background: #F6F9FF;
      border: 1px solid #E4EEFF;
      padding: 6px 10px;
      font-size: 10.3px;
      line-height: 1.46;
      color: #1E3A8A;
    }

    .module-tip strong {
      font-weight: 700;
      color: #0C2B7E;
    }

    .visual-pair {
      display: grid;
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: 11px;
      align-items: stretch;
    }

    .visual-module {
      display: flex;
      flex-direction: column;
      gap: 8px;
    }

    .visual-pair .visual-module .module-card {
      flex: 1;
    }

    .rule-box {
      margin-top: auto;
      border-radius: 14px;
      background: #0C2B7E;
      color: #FFFFFF;
      padding: 13px 16px;
    }

    .rule-title {
      margin: 0 0 8px 0;
      font-size: 12.5px;
      font-weight: 700;
      color: #FFFFFF;
    }

    .rule-grid {
      display: grid;
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: 10px;
    }

    .rule-item {
      border-radius: 10px;
      background: rgba(255, 255, 255, 0.08);
      border: 1px solid rgba(255, 255, 255, 0.14);
      padding: 8px 11px;
    }

    .rule-badge {
      display: inline-block;
      font-family: 'JetBrains Mono', monospace;
      font-size: 9.5px;
      font-weight: 700;
      padding: 2.5px 7px;
      border-radius: 999px;
      margin-bottom: 5px;
    }

    .rule-badge-pass {
      background: rgba(16, 185, 129, 0.22);
      color: #A7F3D0;
    }

    .rule-badge-fail {
      background: rgba(251, 191, 36, 0.22);
      color: #FDE68A;
    }

    .rule-item p {
      margin: 0;
      font-size: 10.3px;
      line-height: 1.48;
      color: #DCE8FF;
    }

    .three-col {
      display: grid;
      grid-template-columns: repeat(3, minmax(0, 1fr));
      gap: 10px;
    }

    .feature-card {
      border: 1px solid #E2EAF7;
      border-radius: 12px;
      background: #F8FAFF;
      padding: 12px 13px;
    }

    .feature-title {
      margin: 0;
      font-size: 12.2px;
      font-weight: 700;
      color: #0C2B7E;
    }

    .feature-desc {
      margin: 5px 0 0 0;
      font-size: 10.6px;
      line-height: 1.54;
      color: #475569;
    }

    .export-strip {
      border-radius: 13px;
      border: 1px solid #DCE7FA;
      background: #FFFFFF;
      padding: 12px 15px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 12px;
    }

    .export-strip-item {
      flex: 1;
      padding-right: 10px;
      border-right: 1px solid #E8EEF8;
    }

    .export-strip-item:last-child {
      padding-right: 0;
      border-right: none;
    }

    .export-strip-ext {
      font-family: 'JetBrains Mono', monospace;
      font-size: 9.5px;
      font-weight: 700;
      color: #1562FF;
    }

    .export-strip-name {
      font-size: 11.8px;
      font-weight: 700;
      color: #0B1221;
      margin-top: 2px;
    }

    .export-strip-note {
      font-size: 10.2px;
      color: #64748B;
      margin-top: 2px;
    }

    /* ================= PAGE 6: PROFILES ================= */
    .dev-stack {
      display: flex;
      flex-direction: column;
      gap: 11px;
    }

    .dev-card {
      border: 1px solid #E2EAF7;
      border-radius: 15px;
      background: #FFFFFF;
      padding: 15px 17px;
      display: flex;
      align-items: flex-start;
      gap: 14px;
    }

    .dev-avatar {
      width: 44px;
      height: 44px;
      border-radius: 12px;
      display: flex;
      align-items: center;
      justify-content: center;
      font-family: 'JetBrains Mono', monospace;
      font-size: 14px;
      font-weight: 700;
      flex-shrink: 0;
    }

    .dev-info {
      flex: 1;
      min-width: 0;
    }

    .dev-header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 10px;
    }

    .dev-name {
      margin: 0;
      font-size: 15px;
      font-weight: 800;
      color: #0B1221;
    }

    .dev-nim {
      font-family: 'JetBrains Mono', monospace;
      font-size: 11px;
      font-weight: 700;
      color: #1562FF;
      background: #E8F0FF;
      padding: 4px 10px;
      border-radius: 8px;
      flex-shrink: 0;
    }

    .dev-role {
      display: inline-block;
      margin-top: 5px;
      font-size: 10.5px;
      font-weight: 700;
      padding: 3px 9px;
      border-radius: 999px;
    }

    .dev-summary {
      margin: 7px 0 0 0;
      font-size: 11.8px;
      line-height: 1.58;
      color: #475569;
    }

    .lecturer-card {
      position: relative;
      overflow: hidden;
      border-radius: 18px;
      background: linear-gradient(135deg, #091E5A 0%, #0C2B7E 60%, #1549BE 100%);
      color: #FFFFFF;
      padding: 22px 24px;
    }

    .lecturer-orb {
      position: absolute;
      right: -24mm;
      bottom: -24mm;
      width: 68mm;
      height: 68mm;
      border-radius: 999px;
      border: 12mm solid rgba(255, 255, 255, 0.06);
      pointer-events: none;
    }

    .lecturer-eyebrow {
      font-family: 'JetBrains Mono', monospace;
      font-size: 10px;
      font-weight: 700;
      letter-spacing: 0.14em;
      text-transform: uppercase;
      color: #93C5FD;
    }

    .lecturer-name {
      margin: 6px 0 0 0;
      font-size: 20px;
      font-weight: 800;
      letter-spacing: -0.02em;
      color: #FFFFFF;
    }

    .lecturer-course {
      margin: 4px 0 0 0;
      font-size: 12.5px;
      font-weight: 600;
      color: #BFDBFE;
    }

    .lecturer-note {
      margin: 10px 0 0 0;
      font-size: 11.8px;
      line-height: 1.62;
      color: #DCE8FF;
      max-width: 150mm;
    }

    .colophon-card {
      margin-top: auto;
      border-radius: 15px;
      border: 1px solid #E2EAF7;
      background: #F8FAFF;
      padding: 15px 18px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 14px;
    }

    .colophon-brand {
      display: flex;
      align-items: center;
      gap: 12px;
    }

    .colophon-title {
      font-size: 14px;
      font-weight: 800;
      color: #0B1221;
    }

    .colophon-sub {
      font-size: 11px;
      color: #64748B;
      margin-top: 2px;
    }

    .colophon-meta {
      text-align: right;
      font-family: 'JetBrains Mono', monospace;
      font-size: 10.5px;
      color: #0C2B7E;
      font-weight: 600;
      line-height: 1.5;
    }
  </style>
</head>
<body>

  <!-- ================= PAGE 1: COVER ================= -->
  <section class="page">
    <div class="cover-hero">
      ${patternDataUri ? `<img class="cover-pattern" src="${patternDataUri}" alt="" />` : ''}
      <div class="cover-orb"></div>

      <div class="cover-top">
        <div class="cover-brand">
          ${logoSvg('white', 42)}
          <div>
            <div class="cover-brand-name">${escapeHtml(GUIDE_META.productName)}</div>
            <div class="cover-brand-sub mono">${escapeHtml(GUIDE_META.productTagline)}</div>
          </div>
        </div>
        <div class="cover-edition mono">${escapeHtml(GUIDE_META.edition)}</div>
      </div>

      <div class="cover-main">
        <div class="cover-eyebrow mono">PANDUAN PENGGUNA APLIKASI</div>
        <h1 class="cover-title">${escapeHtml(GUIDE_META.title)}<br />${escapeHtml(GUIDE_META.productName)}</h1>
        <p class="cover-subtitle">${escapeHtml(GUIDE_META.subtitle)}</p>
      </div>
    </div>

    <div class="cover-body">
      <div>
        ${browserFrame(shots.ringkasan, '', 'fairpay.app / dashboard / ringkasan', 238)}
      </div>

      <div>
        <div class="section-eyebrow mono">ISI RINGKAS PANDUAN</div>
        <div class="toc-grid">
          <div class="toc-card">
            <div class="toc-head">
              <span class="toc-num mono">01</span>
              <span class="toc-page mono">Hal. 02</span>
            </div>
            <div class="toc-title">Mulai Cepat &amp; Tata Letak</div>
            <p class="toc-desc">Pengenalan FairPay, tiga langkah awal memulai audit, dan tampilan utama dashboard.</p>
          </div>
          <div class="toc-card">
            <div class="toc-head">
              <span class="toc-num mono">02</span>
              <span class="toc-page mono">Hal. 03 &amp; 04</span>
            </div>
            <div class="toc-title">Lima Menu Analisis</div>
            <p class="toc-desc">Panduan visual Ringkasan, Normalitas, Homogenitas, Linearitas, dan Simulasi.</p>
          </div>
          <div class="toc-card">
            <div class="toc-head">
              <span class="toc-num mono">03</span>
              <span class="toc-page mono">Hal. 05</span>
            </div>
            <div class="toc-title">Filter, Mata Uang &amp; Ekspor</div>
            <p class="toc-desc">Pemetaan kolom, satuan mata uang, transparansi rumus, dan format ekspor berkas.</p>
          </div>
          <div class="toc-card">
            <div class="toc-head">
              <span class="toc-num mono">04</span>
              <span class="toc-page mono">Hal. 06</span>
            </div>
            <div class="toc-title">Tim Pengembang &amp; Dosen</div>
            <p class="toc-desc">Profil anggota Kelompok Gemini Stats 5A dan dosen pengampu mata kuliah.</p>
          </div>
        </div>
      </div>

      <div class="cover-footer">
        <div class="cover-footer-left">
          ${logoSvg('color', 23)}
          <span><span class="cover-footer-strong">${escapeHtml(GUIDE_META.groupName)}</span> &middot; Mata Kuliah ${escapeHtml(GUIDE_META.courseName)}</span>
        </div>
        <div class="mono" style="font-weight:600;color:#0C2B7E;">6 Halaman &middot; Dilengkapi Tangkapan Layar</div>
      </div>
    </div>
  </section>

  <!-- ================= PAGE 2: INTRO, QUICK START & DASHBOARD SHOT ================= -->
  <section class="page">
    ${pageHeader('HALAMAN 02 / 06')}
    <div class="page-content">
      <div>
        <div class="section-eyebrow mono">BAGIAN 01</div>
        <h1 class="h1-section">${escapeHtml(GUIDE_INTRO.heading)}</h1>
      </div>

      <div class="intro-box">
        <p>${escapeHtml(GUIDE_INTRO.body)}</p>
      </div>

      <div>
        <div class="section-eyebrow mono" style="margin-bottom:8px;">MULAI AUDIT DALAM TIGA LANGKAH</div>
        <div class="steps-row">
          ${GUIDE_QUICK_STEPS.map(
            (step) => `
              <div class="step-mini">
                <div class="step-badge">${escapeHtml(step.number)}</div>
                <h2 class="step-title">${escapeHtml(step.title)}</h2>
                <p class="step-desc">${escapeHtml(step.description)}</p>
              </div>
            `
          ).join('')}
        </div>
      </div>

      <div>
        <div class="section-eyebrow mono" style="margin-bottom:8px;">TAMPILAN RUANG KERJA UTAMA</div>
        ${browserFrame(
          shots.ringkasan,
          'Panel kiri memuat lima menu uji dan pemilih dataset. Bilah atas menyediakan tombol Panduan, Filter, dan Ekspor laporan. Area utama menampilkan angka kunci, grafik divisi, serta temuan utama.',
          'fairpay.app / ringkasan',
          302
        )}
      </div>

      <div style="margin-top:auto;">
        <div class="two-col">
          <div class="info-card">
            <h3 class="info-card-title">${escapeHtml(GUIDE_DATA_SUPPORT.builtinTitle)}</h3>
            <p class="info-card-body">${escapeHtml(GUIDE_DATA_SUPPORT.builtinBody)}</p>
          </div>
          <div class="info-card">
            <h3 class="info-card-title">${escapeHtml(GUIDE_DATA_SUPPORT.uploadTitle)}</h3>
            <p class="info-card-body">${escapeHtml(GUIDE_DATA_SUPPORT.uploadBody)}</p>
          </div>
        </div>
      </div>
    </div>
    ${pageFooter(2)}
  </section>

  <!-- ================= PAGE 3: RINGKASAN, NORMALITAS & HOMOGENITAS ================= -->
  <section class="page">
    ${pageHeader('HALAMAN 03 / 06')}
    <div class="page-content">
      <div>
        <div class="section-eyebrow mono">BAGIAN 02</div>
        <h1 class="h1-section">Ringkasan, Normalitas &amp; Homogenitas</h1>
        <p class="lead-text">Tiga menu pertama membantu Anda membaca potret gaji secara utuh sebelum melangkah ke proyeksi karier dan simulasi.</p>
      </div>

      <article class="module-card">
        <div class="module-top">
          <div class="module-title-wrap">
            <span class="module-num">${escapeHtml(modRingkasan.number)}</span>
            <h2 class="module-name">${escapeHtml(modRingkasan.tabName)}</h2>
          </div>
          <span class="module-sub">${escapeHtml(modRingkasan.subtitle)}</span>
        </div>
        <p class="module-desc">${escapeHtml(modRingkasan.description)}</p>
        <div class="module-tip"><strong>Tips praktis:</strong> ${escapeHtml(modRingkasan.tip)}</div>
      </article>

      <div class="visual-pair">
        <div class="visual-module">
          <article class="module-card">
            <div class="module-top">
              <div class="module-title-wrap">
                <span class="module-num">${escapeHtml(modNormalitas.number)}</span>
                <h2 class="module-name">${escapeHtml(modNormalitas.tabName)}</h2>
              </div>
              <span class="module-sub">Shapiro Wilk</span>
            </div>
            <p class="module-desc">${escapeHtml(modNormalitas.description)}</p>
            <div class="module-tip"><strong>Tips:</strong> ${escapeHtml(modNormalitas.tip)}</div>
          </article>
          ${browserFrame(shots.normalitas, 'Histogram kurva normal, QQ Plot, dan sakelar Transformasi Log Natural.', 'fairpay.app / normalitas', 186)}
        </div>

        <div class="visual-module">
          <article class="module-card">
            <div class="module-top">
              <div class="module-title-wrap">
                <span class="module-num">${escapeHtml(modHomogenitas.number)}</span>
                <h2 class="module-name">${escapeHtml(modHomogenitas.tabName)}</h2>
              </div>
              <span class="module-sub">Uji Levene</span>
            </div>
            <p class="module-desc">${escapeHtml(modHomogenitas.description)}</p>
            <div class="module-tip"><strong>Tips:</strong> ${escapeHtml(modHomogenitas.tip)}</div>
          </article>
          ${browserFrame(shots.homogenitas, 'Perbandingan sebaran varians antarkelompok dan rasio kesetaraan.', 'fairpay.app / homogenitas', 186)}
        </div>
      </div>

      <div class="rule-box">
        <div class="rule-title">${escapeHtml(GUIDE_READING_RULE.title)}</div>
        <div class="rule-grid">
          <div class="rule-item">
            <span class="rule-badge rule-badge-pass">${escapeHtml(GUIDE_READING_RULE.passLabel)}</span>
            <p>${escapeHtml(GUIDE_READING_RULE.passText)}</p>
          </div>
          <div class="rule-item">
            <span class="rule-badge rule-badge-fail">${escapeHtml(GUIDE_READING_RULE.failLabel)}</span>
            <p>${escapeHtml(GUIDE_READING_RULE.failText)}</p>
          </div>
        </div>
      </div>
    </div>
    ${pageFooter(3)}
  </section>

  <!-- ================= PAGE 4: LINEARITAS & SIMULASI ================= -->
  <section class="page">
    ${pageHeader('HALAMAN 04 / 06')}
    <div class="page-content">
      <div>
        <div class="section-eyebrow mono">BAGIAN 02 &middot; LANJUTAN</div>
        <h1 class="h1-section">Linearitas &amp; Simulator Kebijakan</h1>
      </div>

      <div class="visual-module">
        <article class="module-card">
          <div class="module-top">
            <div class="module-title-wrap">
              <span class="module-num">${escapeHtml(modLinearitas.number)}</span>
              <h2 class="module-name">${escapeHtml(modLinearitas.tabName)}</h2>
            </div>
            <span class="module-sub">${escapeHtml(modLinearitas.subtitle)}</span>
          </div>
          <p class="module-desc">${escapeHtml(modLinearitas.description)}</p>
          <div class="module-tip"><strong>Tips praktis:</strong> ${escapeHtml(modLinearitas.tip)}</div>
        </article>
        ${browserFrame(
          shots.linearitas,
          'Diagram pencar gaji terhadap masa kerja beserta perbandingan garis regresi linear dan kurva kuadratik.',
          'fairpay.app / linearitas',
          240
        )}
      </div>

      <div class="visual-module" style="margin-top:auto;">
        <article class="module-card">
          <div class="module-top">
            <div class="module-title-wrap">
              <span class="module-num">${escapeHtml(modSimulasi.number)}</span>
              <h2 class="module-name">${escapeHtml(modSimulasi.tabName)}</h2>
            </div>
            <span class="module-sub">${escapeHtml(modSimulasi.subtitle)}</span>
          </div>
          <p class="module-desc">${escapeHtml(modSimulasi.description)}</p>
          <div class="module-tip"><strong>Tips praktis:</strong> ${escapeHtml(modSimulasi.tip)}</div>
        </article>
        ${browserFrame(
          shots.simulasi,
          'Pengatur subsidi gaji bawah, bonus loyalitas, estimasi anggaran, serta perbandingan status uji sebelum dan sesudah.',
          'fairpay.app / simulasi',
          240
        )}
      </div>
    </div>
    ${pageFooter(4)}
  </section>

  <!-- ================= PAGE 5: FILTER, CURRENCY, FORMULAS & EXPORT ================= -->
  <section class="page">
    ${pageHeader('HALAMAN 05 / 06')}
    <div class="page-content">
      <div>
        <div class="section-eyebrow mono">BAGIAN 03</div>
        <h1 class="h1-section">Filter, Mata Uang &amp; Ekspor Laporan</h1>
        <p class="lead-text">Seluruh alat bantu pada bilah atas memudahkan Anda menyesuaikan variabel audit, memeriksa rumus, hingga menyimpan hasil ke Excel atau CSV.</p>
      </div>

      <div class="three-col">
        ${GUIDE_FEATURES.map(
          (feat) => `
            <div class="feature-card">
              <h3 class="feature-title">${escapeHtml(feat.title)}</h3>
              <p class="feature-desc">${escapeHtml(feat.description)}</p>
            </div>
          `
        ).join('')}
      </div>

      <div>
        <div class="section-eyebrow mono" style="margin-bottom:8px;">JENDELA FILTER, PEMETAAN KOLOM &amp; MATA UANG</div>
        ${browserFrame(
          shots.filter,
          'Dari satu jendela ini Anda dapat memetakan ulang kolom gaji, kelompok, pengalaman, mengganti mata uang (IDR, USD, EUR, dan lainnya), serta menyaring divisi tertentu.',
          'fairpay.app / filter',
          360
        )}
      </div>

      <div style="margin-top:auto;">
        <div class="section-eyebrow mono" style="margin-bottom:8px;">PILIHAN FORMAT BERKAS EKSPOR</div>
        <div class="export-strip">
          <div class="export-strip-item">
            <div class="export-strip-ext">.XLSX LENGKAP</div>
            <div class="export-strip-name">Laporan Excel</div>
            <div class="export-strip-note">5 lembar terformat &amp; 4 diagram siap presentasi</div>
          </div>
          <div class="export-strip-item">
            <div class="export-strip-ext">.CSV DATA</div>
            <div class="export-strip-name">Ekspor Data Mentah</div>
            <div class="export-strip-note">Siap dibuka langsung di Microsoft Excel</div>
          </div>
          <div class="export-strip-item">
            <div class="export-strip-ext">.XLSX TEMPLATE</div>
            <div class="export-strip-name">Template 9 Kolom</div>
            <div class="export-strip-note">20 baris contoh terisi &amp; lembar panduan</div>
          </div>
        </div>
      </div>
    </div>
    ${pageFooter(5)}
  </section>

  <!-- ================= PAGE 6: TEAM & LECTURER PROFILES ================= -->
  <section class="page">
    ${pageHeader('HALAMAN 06 / 06')}
    <div class="page-content" style="gap:16px;">
      <div>
        <div class="section-eyebrow mono">BAGIAN 04</div>
        <h1 class="h1-section">Profil Tim Pengembang &amp; Dosen Pengampu</h1>
        <p class="lead-text">Aplikasi FairPay dirancang dan dikembangkan oleh ${escapeHtml(GUIDE_META.groupName)} sebagai karya terapan pada Mata Kuliah ${escapeHtml(GUIDE_META.courseName)}.</p>
      </div>

      <div>
        <div class="section-eyebrow mono" style="margin-bottom:10px;">TIM PENGEMBANG &middot; ${escapeHtml(GUIDE_META.groupName.toUpperCase())}</div>
        <div class="dev-stack">
          ${GUIDE_DEVELOPERS.map(
            (dev) => `
              <article class="dev-card">
                <div class="dev-avatar" style="background:${dev.bgHex};color:${dev.accentHex};border:1px solid ${dev.borderHex};">
                  ${escapeHtml(dev.initials)}
                </div>
                <div class="dev-info">
                  <div class="dev-header">
                    <h2 class="dev-name">${escapeHtml(dev.name)}</h2>
                    <span class="dev-nim">NIM ${escapeHtml(dev.nim)}</span>
                  </div>
                  <span class="dev-role" style="background:${dev.bgHex};color:${dev.accentHex};border:1px solid ${dev.borderHex};">
                    ${escapeHtml(dev.role)}
                  </span>
                  <p class="dev-summary">${escapeHtml(dev.summary)}</p>
                </div>
              </article>
            `
          ).join('')}
        </div>
      </div>

      <div class="lecturer-card">
        <div class="lecturer-orb"></div>
        <div style="position:relative;z-index:2;">
          <div class="lecturer-eyebrow">${escapeHtml(GUIDE_LECTURER.roleLabel)}</div>
          <h2 class="lecturer-name">${escapeHtml(GUIDE_LECTURER.name)}</h2>
          <div class="lecturer-course">${escapeHtml(GUIDE_LECTURER.course)}</div>
          <p class="lecturer-note">${escapeHtml(GUIDE_LECTURER.note)}</p>
        </div>
      </div>

      <div class="colophon-card">
        <div class="colophon-brand">
          ${logoSvg('color', 36)}
          <div>
            <div class="colophon-title">${escapeHtml(GUIDE_META.productName)} &middot; ${escapeHtml(GUIDE_META.productTagline)}</div>
            <div class="colophon-sub">Audit keadilan struktur gaji berbasis statistika formal</div>
          </div>
        </div>
        <div class="colophon-meta">
          <div>${escapeHtml(GUIDE_META.groupName)}</div>
          <div>${escapeHtml(GUIDE_META.edition)}</div>
        </div>
      </div>
    </div>
    ${pageFooter(6)}
  </section>

</body>
</html>`;

const outHtmlPath = path.resolve(process.cwd(), '.playwright-cli/guide-print.html');
fs.mkdirSync(path.dirname(outHtmlPath), { recursive: true });
fs.writeFileSync(outHtmlPath, html, 'utf-8');
console.log(`Generated visual 6-page print HTML: ${outHtmlPath}`);
