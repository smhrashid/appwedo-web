import { DELIVERY_STEPS } from '../../data/company';

export function ProcessSteps() {
  return (
    <ol className="steps">
      {DELIVERY_STEPS.map((item) => (
        <li key={item.step}>
          <h3>{item.title}</h3>
          <p>{item.description}</p>
        </li>
      ))}
    </ol>
  );
}
