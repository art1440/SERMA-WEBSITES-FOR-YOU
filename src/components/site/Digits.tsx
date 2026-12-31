/** A price whose digits roll to the next value. Screen readers get the plain number from `label`. */
export function Digits({ value, label, prefix = "$" }: { value: number; label?: string; prefix?: string }) {
  const text = `${prefix}${Math.round(value).toLocaleString("en-US")}`;
  const chars = [...text];
  return (
    <span className="digits">
      <span className="sr">{label ?? text}</span>
      <span aria-hidden="true">
        {chars.map((c, i) => {
          const fromRight = chars.length - i;
          return /\d/.test(c) ? (
            <span key={fromRight} className="digit">
              <span style={{ transform: `translateY(${-Number(c) * 10}%)` }}>
                {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((d) => (
                  <i key={d}>{d}</i>
                ))}
              </span>
            </span>
          ) : (
            <span key={`s${fromRight}`}>{c}</span>
          );
        })}
      </span>
    </span>
  );
}
