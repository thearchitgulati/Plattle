import type { ReactNode } from "react";

// Dishes drawn as characters. Each stands on the floor of a 120 by 150 box.
const INK = "#1d2a6d";

function Face({ y, talking, look }: { y: number; talking: boolean; look: number }) {
  return (
    <g transform={`translate(60 ${y})`}>
      <ellipse cx="-21" cy="8" rx="5" ry="3.2" fill="#ff8f7a" opacity=".75" />
      <ellipse cx="21" cy="8" rx="5" ry="3.2" fill="#ff8f7a" opacity=".75" />
      {/* The others glance at whoever is speaking. */}
      <g className="transition-transform duration-300" style={{ transform: `translateX(${look * 4}px)` }}>
        <g className="blink" fill={INK}><circle cx="-12" r="3.800" /><circle cx="12" r="3.800" /></g>
      </g>
      {talking
        ? <ellipse className="chatter" cy="10" rx="6" ry="5.500" fill={INK} />
        : <path d="M-6 7.500q6 6 12 0" fill="none" stroke={INK} strokeWidth="2.800" strokeLinecap="round" />}
    </g>
  );
}

function Figure({ children }: { children: ReactNode }) {
  return <svg aria-hidden viewBox="0 0 120 150" className="block w-full overflow-visible">{children}</svg>;
}

type Props = { talking: boolean; look: number }; // look: -1 left, 0 ahead, 1 right

function Handi(face: Props) {
  return (
    <Figure>
      <path d="M18 74C20 44 40 32 60 32s40 12 42 42Z" fill="#fff6dc" />
      <g fill="none" strokeWidth="3.500" strokeLinecap="round">
        <path stroke="#f08a24" d="m34 58 7-4M56 44l7 2M80 60l6 4M66 62l7-3" />
        <path stroke="#e3cf9a" d="m46 52 6 3M72 48l6 3M44 66l7-1M88 68l4-3M28 68l5-2" />
      </g>
      <path d="M60 36c-2-12 4-20 14-22 2 11-3 19-14 22Z" fill="#2f9e5b" />
      <path d="M58 36c-10 0-17-5-18-14 10 0 17 5 18 14Z" fill="#23804a" />
      <path d="M12 82c0 42 20 64 48 64s48-22 48-64Z" fill="#c9562f" />
      <path d="M84 82c0 34-8 54-24 64 28 0 48-22 48-64Z" fill="#a94322" />
      <rect x="5" y="72" width="110" height="16" rx="8" fill="#e2703f" />
      <Face y={108} {...face} />
    </Figure>
  );
}

function Idli(face: Props) {
  return (
    <Figure>
      <rect x="16" y="110" width="88" height="32" rx="16" fill="#fff" />
      <path d="M20 134c6 6 10 8 16 8h52c6 0 10-2 16-8Z" fill="#dfe3ef" />
      <rect x="12" y="76" width="96" height="38" rx="19" fill="#fff" />
      <path d="M17 105c6 7 11 9 18 9h50c7 0 12-2 18-9Z" fill="#dfe3ef" />
      <rect x="18" y="48" width="84" height="32" rx="16" fill="#fff" />
      <path d="M26 57c6-12 62-12 68 0 2 6-4 8-8 5-3 10-11 10-13 1-4 4-9 4-12 0-2 14-13 14-14 1-4 4-9 3-11-1-4 3-12 1-10-6Z" fill="#57b26a" />
      <path d="M60 50c0-11 7-18 18-18 0 11-7 18-18 18Z" fill="#23804a" />
      <rect x="2" y="140" width="116" height="7" rx="3.500" fill="#8d99b8" />
      <Face y={90} {...face} />
    </Figure>
  );
}

function Coffee(face: Props) {
  return (
    <Figure>
      <g className="steam" fill="none" stroke="#fff" strokeWidth="5" strokeLinecap="round">
        <path d="M48 24c-7-7 7-11 0-19M70 24c-7-7 7-11 0-19" />
      </g>
      <path d="M32 46c0-9 8-10 12-8 4-8 14-8 17-2 5-5 13-3 14 3 7-2 13 1 13 7Z" fill="#fff1d6" />
      <path d="M28 44h64l-7 90H35Z" fill="#d5ddeb" />
      <path d="M76 44h16l-7 90H72Z" fill="#b3bfd6" />
      <rect x="24" y="40" width="72" height="9" rx="4.500" fill="#eef2f9" />
      <path d="M12 118h96l-10 28H22Z" fill="#9dabc7" />
      <path d="M86 118h22l-10 28H80Z" fill="#8593b3" />
      <rect x="6" y="112" width="108" height="9" rx="4.500" fill="#c3cde0" />
      <Face y={78} {...face} />
    </Figure>
  );
}

function Roll(face: Props) {
  return (
    <Figure>
      <path d="M34 36c-2-10 6-16 13-13 5-8 20-8 25 0 8-3 16 3 14 13Z" fill="#57b26a" />
      <g fill="#fff6dc"><rect x="38" y="19" width="17" height="16" rx="3" transform="rotate(-12 46 27)" /><rect x="65" y="18" width="17" height="16" rx="3" transform="rotate(14 73 26)" /></g>
      <path d="M54 34c1-10 12-10 13 0" fill="none" stroke="#c2357e" strokeWidth="4.500" strokeLinecap="round" />
      <path d="M50 20c-3-8 1-13 7-14 2 7-1 12-7 14Z" fill="#2f9e5b" />
      <path d="M30 34c10 8 50 8 60 0l-3 60H33Z" fill="#eda84e" />
      <g fill="#b8691f"><ellipse cx="45" cy="54" rx="5" ry="3.500" /><ellipse cx="70" cy="49" rx="4" ry="3" /><ellipse cx="80" cy="60" rx="3.500" ry="5" /></g>
      <path d="m24 80 72-18-8 84H32Z" fill="#fff" />
      <path d="m24 80 72-18-1.200 12L25 91.500Z" fill="#c4321c" />
      <path d="m31 136 58-3-1 13H32Z" fill="#c4321c" />
      <Face y={106} {...face} />
    </Figure>
  );
}

function Dosa(face: Props) {
  return (
    <Figure>
      <path d="M58 8c3-5 10-3 11 3l35 126c1 4-1 6-5 7-26 5-52 5-78 0-4-1-6-3-5-7Z" fill="#f2ab43" />
      <path d="M62 6c4-1 6 2 7 5l35 126c1 4-1 6-5 7-8 2-15 3-23 3Z" fill="#d98a26" />
      <path d="M50 40c7 4 16 4 25 0M42 64c12 6 28 6 41 0M23 128c24 7 50 7 74 0" fill="none" stroke="#b8691f" strokeWidth="3" strokeLinecap="round" opacity=".7" />
      <Face y={94} {...face} />
    </Figure>
  );
}

function Kebab(face: Props) {
  return (
    <Figure>
      <path d="M60 4v142" stroke="#8d99b8" strokeWidth="5" strokeLinecap="round" />
      <rect x="32" y="24" width="56" height="108" rx="26" fill="#c26a3c" />
      <path d="M66 24c14 1 22 12 22 26v56c0 14-8 25-22 26 6-34 6-74 0-108Z" fill="#a04e27" />
      <path d="M38 48c8 5 17 7 27 5M36 116c12 7 26 8 40 3M46 34c7 3 14 4 22 2" fill="none" stroke="#7a3417" strokeWidth="4.500" strokeLinecap="round" />
      <path d="M82 146c-14 0-20-10-18-22 14 0 23 8 18 22Z" fill="#2f9e5b" />
      <path d="M22 146a19 19 0 0 1 38 0Z" fill="#ffe98f" /><path d="M27 146a14 14 0 0 1 28 0Z" fill="#f6c51c" />
      <Face y={80} {...face} />
    </Figure>
  );
}

function Curry(face: Props) {
  return (
    <Figure>
      <path d="M2 88c0-10 12-12 16-4M118 88c0-10-12-12-16-4" fill="none" stroke="#6fb5a6" strokeWidth="6" strokeLinecap="round" />
      <path d="M12 82c0 40 18 64 48 64s48-24 48-64Z" fill="#c4eae0" />
      <path d="M86 82c0 32-9 53-26 64 30 0 48-24 48-64Z" fill="#9ad3c6" />
      <path d="M16 80c4-16 24-22 44-22s40 6 44 22Z" fill="#ec7420" />
      <g fill="#fff6dc"><rect x="32" y="50" width="19" height="17" rx="3" transform="rotate(-14 41 58)" /><rect x="66" y="47" width="20" height="18" rx="3" transform="rotate(12 76 56)" /></g>
      <path d="M38 73c10-7 20 5 30-1s14-3 16-1" fill="none" stroke="#fff6dc" strokeWidth="3.500" strokeLinecap="round" />
      <path d="M58 54c-7-10-2-20 7-24 5 10 2 19-7 24Z" fill="#2f9e5b" />
      <rect x="6" y="76" width="108" height="12" rx="6" fill="#e3f7f1" />
      <Face y={109} {...face} />
    </Figure>
  );
}

function Barfi(face: Props) {
  return (
    <Figure>
      <path d="M60 42 108 94 60 142 12 94Z" fill="#fff3d3" stroke="#fff3d3" strokeWidth="9" strokeLinejoin="round" />
      <path d="M60 42 108 94 60 142Z" fill="#f1dcaa" stroke="#f1dcaa" strokeWidth="9" strokeLinejoin="round" />
      <path d="m60 42 24 26-14 7-9-5-13 6-10-10Z" fill="#fff" />
      <g fill="#57a65f"><ellipse cx="60" cy="54" rx="6" ry="3" transform="rotate(-24 60 54)" /><ellipse cx="42" cy="122" rx="5" ry="2.500" transform="rotate(30 42 122)" /><ellipse cx="80" cy="120" rx="5" ry="2.500" transform="rotate(-34 80 120)" /></g>
      <Face y={92} {...face} />
    </Figure>
  );
}

// In order of who gets a place at the table. "is" says which reviewed dishes a character can stand for;
// "line" is the dish's own voice, written by us, never a customer's words.
export const CHARACTERS = [
  { id: "coffee", is: /coffee/i, line: "Two sips and you’ll forgive Monday.", Drawing: Coffee },
  { id: "handi", is: /biryani/i, line: "You’ll say we’re sharing. We’re not.", Drawing: Handi },
  { id: "idli", is: /idli/i, line: "Dunk me. The sambar won’t bite.", Drawing: Idli },
  { id: "roll", is: /wrap|roll/i, line: "Eat me over the plate. Trust me.", Drawing: Roll },
  { id: "dosa", is: /dosa/i, line: "Start at the crispy end. Everyone does.", Drawing: Dosa },
  { id: "kebab", is: /kebab/i, line: "Squeeze the lemon. Then stop talking.", Drawing: Kebab },
  { id: "curry", is: /paneer (?!wrap)|dal/i, line: "Forget the spoon. Tear some naan.", Drawing: Curry },
  { id: "barfi", is: /barfi/i, line: "“Just one piece,” they all said.", Drawing: Barfi },
];
