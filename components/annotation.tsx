'use client';

import { useCallback, useEffect, useRef, type JSX } from 'react';
import { useInView } from 'react-intersection-observer';

import { annotate } from 'rough-notation';

export type AnnotationProps = JSX.IntrinsicElements['span'] & {
  type: 'box' | 'circle' | 'highlight' | 'underline';
};

export const Annotation = ({ type, children, ...props }: AnnotationProps) => {
  const elRef = useRef<HTMLSpanElement | null>(null);
  const annotationRef = useRef<ReturnType<typeof annotate> | null>(null);

  const { ref: inViewRef, inView } = useInView({
    rootMargin: '0% 0% -20% 0%',
    threshold: 0.5,
    triggerOnce: true,
  });

  const setRef = useCallback(
    (node: HTMLSpanElement | null) => {
      elRef.current = node;
      inViewRef(node);
    },
    [inViewRef],
  );

  useEffect(() => {
    if (inView && elRef.current) {
      annotationRef.current?.remove();
      const annotation = annotate(elRef.current, {
        type,
        color: `var(--annotation-${type})`,
        strokeWidth: 2,
        multiline: true,
      });
      annotationRef.current = annotation;
      annotation.show();
    }

    return () => {
      annotationRef.current?.remove();
      annotationRef.current = null;
    };
  }, [inView, type]);

  return (
    <span ref={setRef} {...props}>
      {children}
    </span>
  );
};
