import { type Editor } from "grapesjs";

const SOCIAL_GROUP = "social-group";
const SOCIAL_ELEMENT = "social-element";

const SOCIAL_SHAPES = {
  square: {
    label: "Square",
    radius: "6px",
  },
  circle: {
    label: "Circle",
    radius: "50%",
  },
} as const;

type SocialShape = keyof typeof SOCIAL_SHAPES;
const DEFAULT_SOCIAL_SHAPE: SocialShape = "square";

const createIcon = (inner: string, _color?: string) =>
  `<svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">${inner}</svg>`;

const SOCIALS = {
  facebook: {
    label: "Facebook",
    color: "#1877F2",
    icon: `<svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
<path fill="currentColor" d="M 9 13.625 L 9 21.601562 L 13.351562 21.601562 L 13.351562 13.625 L 16.59375 13.625 L 17.269531 9.957031 L 13.351562 9.957031 L 13.351562 8.660156 C 13.351562 6.71875 14.109375 5.976562 16.078125 5.976562 C 16.6875 5.976562 17.179688 5.992188 17.464844 6.023438 L 17.464844 2.695312 C 16.925781 2.550781 15.613281 2.398438 14.859375 2.398438 C 10.847656 2.398438 9 4.292969 9 8.378906 L 9 9.957031 L 6.523438 9.957031 L 6.523438 13.625 Z M 9 13.625 "/>
</svg>`,
  },
  twitter: {
    label: "Twitter",
    color: "#1DA1F2",
    icon: `<svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <path fill="currentColor" d="M21 6.5c-.7.4-1.4.6-2.2.8a3.6 3.6 0 0 0-6.2 3v.7A9.8 9.8 0 0 1 4 6.2a3.6 3.6 0 0 0 1.1 4.8 3.4 3.4 0 0 1-1.6-.5v.1a3.6 3.6 0 0 0 2.9 3.5c-.3.1-.6.1-.9.1h-.6a3.6 3.6 0 0 0 3.3 2.4 7.2 7.2 0 0 1-4.4 1.5A10.1 10.1 0 0 0 8.4 20c6.5 0 10.1-5.4 10.1-10.1v-.5c.7-.6 1.3-1.3 1.8-2.1Z" />
    </svg>`,
  },
  google: {
    label: "Google",
    color: "#DD4B39",
    icon: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640" aria-hidden="true">
    <path fill="currentColor" d="M386.3 292.5C388.1 302.2 389.4 311.9 389.4 324.5C389.4 434.3 315.8 512 205 512C98.9 512 13 426.1 13 320C13 213.9 98.9 128 205 128C256.9 128 300.1 146.9 333.6 178.3L281.5 228.3C267.4 214.7 242.5 198.7 205 198.7C139.5 198.7 86.1 252.9 86.1 320C86.1 387.1 139.5 441.3 205 441.3C281 441.3 309.5 386.6 314 358.5L205 358.5L205 292.5L386.3 292.5L386.3 292.5zM571.7 298.9L571.7 243.2L515.7 243.2L515.7 298.9L460 298.9L460 354.9L515.7 354.9L515.7 410.6L571.7 410.6L571.7 354.9L627.4 354.9L627.4 298.9L571.7 298.9z"/>
    </svg>`,
  },
  instagram: {
    label: "Instagram",
    color:
      "radial-gradient(circle at 30% 107%, #fdf497 0%, #fdf497 5%, #fd5949 45%, #d6249f 60%, #285aeb 90%);",
    icon: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640">
    <path fill="currentColor" d="M320.3 205C256.8 204.8 205.2 256.2 205 319.7C204.8 383.2 256.2 434.8 319.7 435C383.2 435.2 434.8 383.8 435 320.3C435.2 256.8 383.8 205.2 320.3 205zM319.7 245.4C360.9 245.2 394.4 278.5 394.6 319.7C394.8 360.9 361.5 394.4 320.3 394.6C279.1 394.8 245.6 361.5 245.4 320.3C245.2 279.1 278.5 245.6 319.7 245.4zM413.1 200.3C413.1 185.5 425.1 173.5 439.9 173.5C454.7 173.5 466.7 185.5 466.7 200.3C466.7 215.1 454.7 227.1 439.9 227.1C425.1 227.1 413.1 215.1 413.1 200.3zM542.8 227.5C541.1 191.6 532.9 159.8 506.6 133.6C480.4 107.4 448.6 99.2 412.7 97.4C375.7 95.3 264.8 95.3 227.8 97.4C192 99.1 160.2 107.3 133.9 133.5C107.6 159.7 99.5 191.5 97.7 227.4C95.6 264.4 95.6 375.3 97.7 412.3C99.4 448.2 107.6 480 133.9 506.2C160.2 532.4 191.9 540.6 227.8 542.4C264.8 544.5 375.7 544.5 412.7 542.4C448.6 540.7 480.4 532.5 506.6 506.2C532.8 480 541 448.2 542.8 412.3C544.9 375.3 544.9 264.5 542.8 227.5zM495 452C487.2 471.6 472.1 486.7 452.4 494.6C422.9 506.3 352.9 503.6 320.3 503.6C287.7 503.6 217.6 506.2 188.2 494.6C168.6 486.8 153.5 471.7 145.6 452C133.9 422.5 136.6 352.5 136.6 319.9C136.6 287.3 134 217.2 145.6 187.8C153.4 168.2 168.5 153.1 188.2 145.2C217.7 133.5 287.7 136.2 320.3 136.2C352.9 136.2 423 133.6 452.4 145.2C472 153 487.1 168.1 495 187.8C506.7 217.3 504 287.3 504 319.9C504 352.5 506.7 422.6 495 452z"/>
    </svg>`,
  },
  web: {
    label: "Website",
    color: "#111111",
    icon: `<svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      '<circle cx="12" cy="12" r="8.5" stroke="currentColor" stroke-width="1.8" fill="none" />' +
        '<path d="M3.5 12h17" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" />' +
        '<path d="M12 3.5c2.2 2.2 3.5 5.3 3.5 8.5S14.2 18.3 12 20.5 8.5 17.7 8.5 12 9.8 5.7 12 3.5Z" stroke="currentColor" stroke-width="1.5" fill="none" />',
      </svg>`,
  },
  youtube: {
    label: "YouTube",
    color: "#FF0000",
    icon: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640">
    <path fill="currentColor" d="M581.7 188.1C575.5 164.4 556.9 145.8 533.4 139.5C490.9 128 320.1 128 320.1 128C320.1 128 149.3 128 106.7 139.5C83.2 145.8 64.7 164.4 58.4 188.1C47 231 47 320.4 47 320.4C47 320.4 47 409.8 58.4 452.7C64.7 476.3 83.2 494.2 106.7 500.5C149.3 512 320.1 512 320.1 512C320.1 512 490.9 512 533.5 500.5C557 494.2 575.5 476.3 581.8 452.7C593.2 409.8 593.2 320.4 593.2 320.4C593.2 320.4 593.2 231 581.8 188.1zM264.2 401.6L264.2 239.2L406.9 320.4L264.2 401.6z"/>
    </svg>`,
  },
  pinterest: {
    label: "Pinterest",
    color: "#E60023",
    icon: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640">
    <path fill="currentColor" d="M568 320C568 457 457 568 320 568C294.4 568 269.8 564.1 246.6 556.9C256.7 540.4 271.8 513.4 277.4 491.9C280.4 480.3 292.8 432.9 292.8 432.9C300.9 448.3 324.5 461.4 349.6 461.4C424.4 461.4 478.3 392.6 478.3 307.1C478.3 225.2 411.4 163.9 325.4 163.9C218.4 163.9 161.5 235.7 161.5 314C161.5 350.4 180.9 395.7 211.8 410.1C216.5 412.3 219 411.3 220.1 406.8C220.9 403.4 225.1 386.5 227 378.7C227.6 376.2 227.3 374 225.3 371.6C215.2 359.1 207 336.3 207 315C207 260.3 248.4 207.4 319 207.4C379.9 207.4 422.6 248.9 422.6 308.3C422.6 375.4 388.7 421.9 344.6 421.9C320.3 421.9 302 401.8 307.9 377.1C314.9 347.6 328.4 315.8 328.4 294.5C328.4 275.5 318.2 259.6 297 259.6C272.1 259.6 252.1 285.3 252.1 319.8C252.1 341.8 259.5 356.6 259.5 356.6C259.5 356.6 235 460.4 230.5 479.8C225.5 501.2 227.5 531.4 229.6 551C137.4 514.9 72 425.1 72 320C72 183 183 72 320 72C457 72 568 183 568 320z"/>
    </svg>`,
  },
  linkedin: {
    label: "LinkedIn",
    color: "#0A66C2",
    icon: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640">
    <path fill="currentColor" d="M196.3 512L103.4 512L103.4 212.9L196.3 212.9L196.3 512zM149.8 172.1C120.1 172.1 96 147.5 96 117.8C96 103.5 101.7 89.9 111.8 79.8C121.9 69.7 135.6 64 149.8 64C164 64 177.7 69.7 187.8 79.8C197.9 89.9 203.6 103.6 203.6 117.8C203.6 147.5 179.5 172.1 149.8 172.1zM543.9 512L451.2 512L451.2 366.4C451.2 331.7 450.5 287.2 402.9 287.2C354.6 287.2 347.2 324.9 347.2 363.9L347.2 512L254.4 512L254.4 212.9L343.5 212.9L343.5 253.7L344.8 253.7C357.2 230.2 387.5 205.4 432.7 205.4C526.7 205.4 544 267.3 544 347.7L544 512L543.9 512z"/>
    </svg>`,
  },
  snapchat: {
    label: "Snapchat",
    color: "#f0f0f0",
    icon: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="24" height="24" style="opacity:1;"><g fill="none"><g clip-path="url(#SVGXv8lpc2Y)"><path stroke="black" fill="#FFFC00" d="M5.829 4.533c-.6 1.344-.363 3.752-.267 5.436c-.648.359-1.48-.271-1.951-.271c-.49 0-1.075.322-1.167.802c-.066.346.089.85 1.201 1.289c.43.17 1.453.37 1.69.928c.333.784-1.71 4.403-4.918 4.931a.5.5 0 0 0-.416.519c.056.975 2.242 1.357 3.211 1.507c.099.134.179.7.306 1.131c.057.193.204.424.582.424c.493 0 1.312-.38 2.738-.144c1.398.233 2.712 2.215 5.235 2.215c2.345 0 3.744-1.991 5.09-2.215c.779-.129 1.448-.088 2.196.058c.515.101.977.157 1.124-.349c.129-.437.208-.992.305-1.123c.96-.149 3.156-.53 3.211-1.505a.5.5 0 0 0-.416-.519c-3.154-.52-5.259-4.128-4.918-4.931c.236-.557 1.252-.755 1.69-.928c.814-.321 1.222-.716 1.213-1.173c-.011-.585-.715-.934-1.233-.934c-.527 0-1.284.624-1.897.286c.096-1.698.332-4.095-.267-5.438C17.036 1.986 14.511.7 11.987.7C9.479.7 6.973 1.968 5.829 4.533"/></g><defs><clipPath id="SVGXv8lpc2Y"><path fill="#fff" d="M0 0h24v24H0z"/></clipPath></defs></g>
  </svg>`,
  },
  vimeo: {
    label: "Vimeo",
    color: "#1AB7EA",
    icon: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640">
    <path fill="currentColor" d="M543.8 217.6C541.8 261.2 511.4 320.9 452.4 396.7C391.5 475.9 340 515.5 297.8 515.5C271.7 515.5 249.6 491.4 231.5 443.2C196.3 314 181.3 238.3 152.2 238.3C148.8 238.3 137.1 245.4 117 259.4L96 232.2C147.6 186.9 196.9 136.5 227.8 133.7C262.7 130.3 284.1 154.2 292.2 205.2C320.9 386.7 333.6 414.1 385.8 331.9C404.5 302.3 414.6 279.8 416 264.3C420.8 218.4 380.2 221.5 352.7 233.3C374.7 161.2 416.8 126.2 478.9 128.2C524.7 129.4 546.4 159.3 543.8 217.6z"/>
    </svg>`,
  },
  tumblr: {
    label: "Tumblr",
    color: "#36465D",
    icon: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640">
    <path fill="currentColor" d="M469.9 544.3C456.3 558.8 419.9 576 372.5 576C251.7 576 225.5 487.2 225.5 435.4L225.5 291.4L178 291.4C172.5 291.4 168 286.9 168 281.4L168 213.4C168 206.2 172.5 199.8 179.3 197.4C241.3 175.6 260.8 121.4 263.6 80.3C264.4 69.3 270.1 64 279.7 64L350.6 64C356.1 64 360.6 68.5 360.6 74L360.6 189.2L443.6 189.2C449.1 189.2 453.6 193.6 453.6 199.1L453.6 280.8C453.6 286.3 449.1 290.8 443.6 290.8L360.2 290.8L360.2 424C360.2 458.2 383.9 477.6 428.2 459.8C433 457.9 437.2 456.6 440.9 457.6C444.4 458.5 446.7 461 448.3 465.5L470.3 529.8C472.1 534.8 473.6 540.4 469.9 544.3z"/>
    </svg>`,
  },
  github: {
    label: "GitHub",
    color: "#24292F",
    icon: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640">
    <path fill="currentColor" d="M237.9 461.4C237.9 463.4 235.6 465 232.7 465C229.4 465.3 227.1 463.7 227.1 461.4C227.1 459.4 229.4 457.8 232.3 457.8C235.3 457.5 237.9 459.1 237.9 461.4zM206.8 456.9C206.1 458.9 208.1 461.2 211.1 461.8C213.7 462.8 216.7 461.8 217.3 459.8C217.9 457.8 216 455.5 213 454.6C210.4 453.9 207.5 454.9 206.8 456.9zM251 455.2C248.1 455.9 246.1 457.8 246.4 460.1C246.7 462.1 249.3 463.4 252.3 462.7C255.2 462 257.2 460.1 256.9 458.1C256.6 456.2 253.9 454.9 251 455.2zM316.8 72C178.1 72 72 177.3 72 316C72 426.9 141.8 521.8 241.5 555.2C254.3 557.5 258.8 549.6 258.8 543.1C258.8 536.9 258.5 502.7 258.5 481.7C258.5 481.7 188.5 496.7 173.8 451.9C173.8 451.9 162.4 422.8 146 415.3C146 415.3 123.1 399.6 147.6 399.9C147.6 399.9 172.5 401.9 186.2 425.7C208.1 464.3 244.8 453.2 259.1 446.6C261.4 430.6 267.9 419.5 275.1 412.9C219.2 406.7 162.8 398.6 162.8 302.4C162.8 274.9 170.4 261.1 186.4 243.5C183.8 237 175.3 210.2 189 175.6C209.9 169.1 258 202.6 258 202.6C278 197 299.5 194.1 320.8 194.1C342.1 194.1 363.6 197 383.6 202.6C383.6 202.6 431.7 169 452.6 175.6C466.3 210.3 457.8 237 455.2 243.5C471.2 261.2 481 275 481 302.4C481 398.9 422.1 406.6 366.2 412.9C375.4 420.8 383.2 435.8 383.2 459.3C383.2 493 382.9 534.7 382.9 542.9C382.9 549.4 387.5 557.3 400.2 555C500.2 521.8 568 426.9 568 316C568 177.3 455.5 72 316.8 72zM169.2 416.9C167.9 417.9 168.2 420.2 169.9 422.1C171.5 423.7 173.8 424.4 175.1 423.1C176.4 422.1 176.1 419.8 174.4 417.9C172.8 416.3 170.5 415.6 169.2 416.9zM158.4 408.8C157.7 410.1 158.7 411.7 160.7 412.7C162.3 413.7 164.3 413.4 165 412C165.7 410.7 164.7 409.1 162.7 408.1C160.7 407.5 159.1 407.8 158.4 408.8zM190.8 444.4C189.2 445.7 189.8 448.7 192.1 450.6C194.4 452.9 197.3 453.2 198.6 451.6C199.9 450.3 199.3 447.3 197.3 445.4C195.1 443.1 192.1 442.8 190.8 444.4zM179.4 429.7C177.8 430.7 177.8 433.3 179.4 435.6C181 437.9 183.7 438.9 185 437.9C186.6 436.6 186.6 434 185 431.7C183.6 429.4 181 428.4 179.4 429.7z"/>
    </svg>`,
  },
  soundcloud: {
    label: "SoundCloud",
    color: "#FF7700",
    icon: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640">
    <path fill="currentColor" d="M640.2 362.6C638.9 385.7 628.7 407.4 611.8 423.1C594.9 438.8 572.6 447.5 549.5 447.2L331.5 447.2C326.7 447.2 322.1 445.2 318.7 441.8C315.3 438.4 313.4 433.8 313.4 429L313.4 194.2C313.2 190.2 314.3 186.2 316.5 182.8C318.7 179.4 321.8 176.7 325.5 175.1C325.5 175.1 345.6 161.2 387.8 161.2C413.6 161.2 438.9 168.1 461.1 181.3C478.4 191.5 493.4 205.1 505.2 221.4C517 237.7 525.2 256.2 529.4 275.8C536.9 273.7 544.7 272.6 552.5 272.6C564.2 272.5 575.8 274.8 586.7 279.3C597.6 283.8 607.2 290.6 615.4 299C623.6 307.4 630 317.3 634.3 328.3C638.6 339.3 640.6 350.9 640.2 362.6zM286.2 209.1C286.3 208.1 286.2 207.1 285.9 206.2C285.6 205.3 285.1 204.4 284.4 203.6C283.7 202.8 282.9 202.3 282 201.9C280.2 201.1 278 201.1 276.2 201.9C275.3 202.3 274.5 202.9 273.8 203.6C273.1 204.3 272.6 205.2 272.3 206.2C272 207.2 271.9 208.1 272 209.1C266 288 261.4 362 272 440.7C272.2 442.4 273 444 274.3 445.2C276.9 447.6 281.1 447.6 283.7 445.2C285 444 285.8 442.4 286 440.7C297.3 361.3 292.6 288.7 286 209.1L286.2 209.1zM242.2 236.4C242 234.6 241.1 232.9 239.8 231.7C238.5 230.5 236.7 229.8 234.8 229.8C232.9 229.8 231.2 230.5 229.8 231.7C228.4 232.9 227.6 234.6 227.4 236.4C219.5 304.3 219.5 372.9 227.4 440.8C227.7 442.6 228.6 444.2 229.9 445.3C231.2 446.4 233 447.1 234.7 447.1C236.4 447.1 238.2 446.5 239.5 445.3C240.8 444.1 241.7 442.5 242 440.8C250.8 373 250.8 304.3 242.1 236.4L242.2 236.4zM197.9 229.5C197.7 227.7 196.9 226.1 195.6 224.9C194.3 223.7 192.6 223.1 190.8 223.1C189 223.1 187.3 223.8 186 224.9C184.7 226 183.9 227.7 183.7 229.5C177 301.5 173.5 368.8 183.7 440.6C183.7 442.5 184.4 444.3 185.8 445.6C187.2 446.9 188.9 447.7 190.8 447.7C192.7 447.7 194.5 447 195.8 445.6C197.1 444.2 197.9 442.5 197.9 440.6C208.4 367.8 205.2 302.4 198 229.5L197.9 229.5zM153.9 250.1C153.9 248.2 153.1 246.3 151.8 244.9C150.5 243.5 148.6 242.8 146.6 242.8C144.6 242.8 142.8 243.6 141.4 244.9C140 246.2 139.3 248.1 139.3 250.1C131.2 313.4 131.2 377.6 139.3 440.9C139.5 442.7 140.3 444.3 141.7 445.5C143.1 446.7 144.8 447.4 146.5 447.4C148.2 447.4 150 446.7 151.3 445.5C152.6 444.3 153.5 442.7 153.7 440.9C162.5 377.6 162.6 313.4 154 250.1L153.9 250.1zM109.4 297.7C109.4 295.8 108.6 293.9 107.3 292.6C106 291.3 104.1 290.5 102.2 290.5C100.3 290.5 98.4 291.3 97.1 292.6C95.8 293.9 95 295.8 95 297.7C84.5 346.9 89.5 391.6 95.4 441.3C95.7 442.9 96.5 444.4 97.7 445.5C98.9 446.6 100.5 447.2 102.2 447.2C103.9 447.2 105.4 446.6 106.7 445.5C108 444.4 108.8 443 109 441.3C115.6 390.9 120.6 347.2 109.4 297.7zM65.3 290.2C65.1 288.4 64.2 286.7 62.9 285.4C61.6 284.1 59.7 283.5 57.9 283.5C56.1 283.5 54.3 284.2 52.9 285.4C51.5 286.6 50.7 288.3 50.5 290.2C41.2 340.4 44.3 384.6 50.8 434.7C51.5 442.3 64.4 442.2 65.2 434.7C72.4 383.8 75.7 340.9 65.5 290.2L65.3 290.2zM20.7 314.8C20.5 313 19.6 311.3 18.3 310C17 308.7 15.1 308.1 13.3 308.1C11.5 308.1 9.7 308.8 8.3 310C6.9 311.2 6 312.9 5.9 314.8C-2.6 348.5 0 376.4 6.5 410.2C6.7 411.9 7.5 413.5 8.8 414.6C10.1 415.7 11.7 416.4 13.5 416.4C15.3 416.4 16.9 415.8 18.2 414.6C19.5 413.4 20.3 411.9 20.5 410.2C28 375.7 31.7 348.4 20.9 314.8L20.7 314.8z"/>
    </svg>`,
  },
  medium: {
    label: "Medium",
    color: "#02B875",
    icon: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640">
    <path fill="currentColor" d="M465.4 96C508.8 96 544 131.2 544 174.6L544 258.4C542.1 258.3 540.2 258.2 538.3 258.2L537.9 258.2C527.9 258.2 515.6 260.6 506.8 265C496.8 269.6 488.1 276.5 480.8 285.6C469 300.2 461.9 319.9 460.2 342C460.1 342.7 460.1 343.3 460 344C459.9 344.7 459.9 345.2 459.9 345.9C459.8 347.1 459.8 348.3 459.8 349.5C459.8 351.4 459.7 353.3 459.8 355.3C461 405.4 488 445.5 536.1 445.5C538.8 445.5 541.4 445.4 544 445.1L544 465.5C544 508.9 508.8 544.1 465.4 544.1L174.6 544C131.2 544 96 508.8 96 465.4L96 174.6C96 131.2 131.2 96 174.6 96L465.4 96zM178.3 202.9L178.6 203C191.8 206 198.4 210.4 198.4 226.4L198.4 413.6C198.4 429.6 191.7 434 178.5 437L178.2 437.1L178.2 439.9L231 439.9L231 437.1L230.7 437C217.5 434 210.8 429.6 210.8 413.6L210.8 237.3L296.9 439.8L301.8 439.8L390.4 231.6L390.4 418.2C389.3 430.8 382.6 434.7 370.7 437.4L370.4 437.5L370.4 440.2L462.3 440.2L462.3 437.5L462 437.4C450.1 434.7 443.3 430.8 442.1 418.2L442 226.4L442.1 226.4C442.1 210.4 448.8 206 462 203L462.3 202.9L462.3 200.2L390.1 200.2L323.1 357.6L256.1 200.2L178.3 200.2L178.3 202.9zM544 404.3C518.9 396.9 501 369.2 502.8 336.5L502.8 336.5L543.9 336.5L543.9 404.3zM537.6 268.7C539.9 268.7 542 269 544 269.6L544 327L503.8 327C505.3 293.4 517.4 269.1 537.6 268.7z"/>
    </svg>`,
  },
  dribbble: {
    label: "Dribbble",
    color: "#EA4C89",
    icon: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640">
    <path fill="currentColor" d="M320 72C183 72 72 183 72 320C72 457 183 568 320 568C457 568 568 457 568 320C568 183 457 72 320 72zM484 186.4C513.5 222.4 531.4 268.4 531.8 318.4C524.8 316.9 454.8 302.7 384.3 311.6C378.5 297.6 373.1 285.2 365.7 270C444 238 479.5 192.5 484 186.5zM460.4 161.9C456.6 167.3 424.7 210.2 349.4 238.4C314.7 174.6 276.2 122.2 270.4 114.4C337.6 98.2 408.4 115.7 460.5 161.9zM229.9 128.6C235.5 136.3 273.3 188.7 308.4 251.1C209.3 277.4 122 277 112.6 276.9C126.3 211.2 170.6 156.5 229.9 128.6zM108.2 320.3C108.2 318.1 108.2 316 108.3 313.8C117.6 314 220.2 315.3 326 283.7C332.1 295.6 337.9 307.6 343.2 319.6C266.6 341.2 197 403.1 162.7 461.9C128.9 424.3 108.2 374.7 108.2 320.3zM190 487.4C212.1 442.2 272.2 383.8 357.6 354.6C387.3 431.9 399.6 496.7 402.8 515.2C334.7 544.2 252.8 536.3 190 487.3zM438.4 495.9C436.2 483 425 421 397.2 344.9C463.6 334.3 521.9 351.7 529.1 354C519.7 412.9 485.8 463.8 438.3 496z"/>
    </svg>`,
  },
  xing: {
    label: "Xing",
    color: "#026466",
    icon: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640">
    <path fill="currentColor" d="M290.7 274C288.9 277.3 265.5 318.4 220.6 397.5C215.7 405.8 209.8 410 202.9 410L137.8 410C130.1 410 125.7 402.5 129.3 395.6L198.3 274.3C198.5 274.3 198.5 274.2 198.3 274L154.4 198.4C150.1 190.6 154.7 184.3 162.9 184.3L228 184.3C235.3 184.3 241.3 188.4 246 196.5L290.7 274zM510.6 110.1L366.6 363.1L366.6 363.4L458.2 530C462.1 537.1 458.4 544.1 449.7 544.1L384.5 544.1C376.9 544.1 370.9 540.1 366.5 531.9L274.1 363.4C277.4 357.6 325.6 272.6 418.9 108.2C423.5 100.1 429.3 96 436.4 96L502.1 96C510.1 96 514.4 102.7 510.6 110.1z"/>
    </svg>`,
  },
} as const;

type SocialType = keyof typeof SOCIALS;
const SOCIAL_OPTIONS = Object.keys(SOCIALS) as SocialType[];
const getSocialInfo = (type?: string) =>
  SOCIALS[(type as SocialType) || "web"] ?? SOCIALS.web;

export default (editor: Editor, _opts = {}) => {
  const domc = editor.DomComponents;

  domc.addType(SOCIAL_GROUP, {
    isComponent: (el) =>
      el?.classList?.contains("gjs-social-group")
        ? { type: SOCIAL_GROUP }
        : undefined,
    model: {
      defaults: {
        name: "Social Group",
        tagName: "div",
        attributes: { class: "gjs-social-group" },
        socialShape: DEFAULT_SOCIAL_SHAPE,
        style: {
          display: "flex",
          gap: "4px",
          "flex-wrap": "wrap",
          "align-items": "center",
        },
        droppable: `[data-gjs-type="${SOCIAL_ELEMENT}"]`,
        stylable: [
          "gap",
          "justify-content",
          "align-items",
          "flex-wrap",
          "padding",
          "padding-top",
          "padding-right",
          "padding-bottom",
          "padding-left",
          "margin",
          "margin-top",
          "margin-right",
          "margin-bottom",
          "margin-left",
          "background-color",
          "border",
          "border-radius",
        ],
        traits: [
          {
            type: "select",
            label: "Shape",
            name: "socialShape",
            changeProp: true,
            options: Object.keys(SOCIAL_SHAPES).map((shape) => ({
              id: shape,
              label: SOCIAL_SHAPES[shape as SocialShape].label,
            })),
          },
        ],
        components: [
          {
            type: SOCIAL_ELEMENT,
            attributes: { href: "#", target: "_blank", rel: "noopener noreferrer" },
            socialType: "facebook",
          },
          {
            type: SOCIAL_ELEMENT,
            attributes: { href: "#", target: "_blank", rel: "noopener noreferrer" },
            socialType: "twitter",
          },
        ],
      },
      init() {
        // If imported from HTML, restore shape from attribute before applying defaults
        const attrs = this.getAttributes?.() || {};
        const shapeAttr = (attrs["data-social-shape"] as string) || "";
        if (shapeAttr) {
          this.set({ socialShape: shapeAttr as SocialShape }, { silent: true });
        }
        this.handleShapeChange = this.handleShapeChange.bind(this);
        this.on("change:socialShape", this.handleShapeChange);
        this.on("component:add", this.handleShapeChange);
        this.handleShapeChange();
      },
      handleShapeChange() {
        const shape =
          (this.get("socialShape") as SocialShape) || DEFAULT_SOCIAL_SHAPE;
        const hasShape = SOCIAL_SHAPES[shape as SocialShape];
        const nextShape = hasShape
          ? (shape as SocialShape)
          : DEFAULT_SOCIAL_SHAPE;
        if (shape !== nextShape) {
          this.set({ socialShape: nextShape }, { silent: true });
        }
        const radius = SOCIAL_SHAPES[nextShape].radius;
        this.addAttributes({
          "data-social-shape": nextShape,
        });
        this.components().forEach((component) => {
          if (component.get("type") === SOCIAL_ELEMENT) {
            component.addStyle({
              "border-radius": radius,
            });
          }
        });
      },
    },
  });

  domc.addType(SOCIAL_ELEMENT, {
    isComponent: (el) =>
      el?.classList?.contains("gjs-social-element")
        ? { type: SOCIAL_ELEMENT }
        : undefined,
    model: {
      defaults: {
        name: "Social Element",
        tagName: "a",
        attributes: {
          class: "gjs-social-element",
          href: "#",
          target: "_blank",
          rel: "noopener noreferrer",
        },
        socialType: "facebook" as SocialType,
        draggable: `[data-gjs-type="${SOCIAL_GROUP}"]`,
        droppable: false,
        editable: false,
        highlightable: true,
        traits: [
          {
            type: "select",
            label: "Social",
            name: "socialType",
            changeProp: true,
            options: SOCIAL_OPTIONS.map((type) => ({
              id: type,
              label: SOCIALS[type].label,
            })),
          },
          {
            type: "text",
            label: "URL",
            name: "url",
            changeProp: true,
          },
        ],
        stylable: [
          "color",
          "background-color",
          "padding",
          "padding-top",
          "padding-right",
          "padding-bottom",
          "padding-left",
          "margin",
          "margin-top",
          "margin-right",
          "margin-bottom",
          "margin-left",
          "font-size",
          "font-weight",
          "border",
          "border-radius",
          "width",
          "height",
        ],
        style: {
          display: "inline-flex",
          "align-items": "center",
          "justify-content": "center",
          "min-width": "40px",
          "min-height": "40px",
          padding: "8px",
          "text-decoration": "none",
          "font-size": "36px",
          "line-height": 0,
          "border-radius": "6px",
          color: "#fff",
          "background-color": SOCIALS.facebook.color,
        },
      },
      init() {
        // If imported from HTML, restore social type from attribute before applying defaults
        const attrs = this.getAttributes?.() || {};
        const typeAttr = (attrs["data-social-type"] as string) || "";
        if (typeAttr) {
          this.set({ socialType: typeAttr as SocialType }, { silent: true });
        }
        this.handleSocialChange = this.handleSocialChange.bind(this);
        this.handleUrlChange = this.handleUrlChange.bind(this);
        this.on("change:socialType", this.handleSocialChange);
        this.on("change:url", this.handleUrlChange);
        // Initialize url prop from current href attribute (for imports or defaults)
        const hrefAttr = (attrs["href"] as string) || "";
        if (hrefAttr) {
          this.set({ url: hrefAttr }, { silent: true });
        }
        this.handleSocialChange();
        this.handleUrlChange();
      },
      handleSocialChange() {
        const socialType = this.get("socialType") as SocialType;
        const type = SOCIALS[socialType] ? socialType : "web";
        if (socialType !== type) {
          this.set({ socialType: type }, { silent: true });
        }
        const { icon, label, color } = getSocialInfo(type);
        this.components(icon);
        this.addAttributes({
          title: label,
          "aria-label": label,
          "data-social-type": type,
        });
        this.addStyle({
          color: "#fff",
          background: color,
        });
      },
      handleUrlChange() {
        const url = (this.get("url") as string) || this.getAttributes()?.href || "#";
        this.addAttributes({ href: url });
      },
    },
  });
};
