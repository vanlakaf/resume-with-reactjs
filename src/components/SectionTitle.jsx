export default function SectionTitle({ id, light = false, children }) {
  return (
    <h2 id={id} className={'section-title' + (light ? ' text-white' : '')}>
      {children}
    </h2>
  );
}
