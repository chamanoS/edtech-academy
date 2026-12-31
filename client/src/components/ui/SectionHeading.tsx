
import type { ReactNode } from 'react';


interface SectionHeadingProps {
  eyebrow: string;
  title: ReactNode;
  description: string;
}


function SectionHeading({ eyebrow, title, description}: SectionHeadingProps) {

  
  return (
    <div className="section-heading">

      <div>
        <div className="section-kicker">
          {eyebrow}
        </div>

        <h2>
          {title}
        </h2>
    </div>

      <p>
        {description}
      </p>

    </div>
  );
}


export default SectionHeading;
