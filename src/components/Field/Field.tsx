import { useLayoutEffect, useRef, useState } from 'react';
import { Ball } from '../Ball/Ball';

export const Field = () => {
    const refField = useRef<HTMLDivElement>(null);
    const [posField, setPosField] = useState({ width: 0, height: 0 });

    useLayoutEffect(() => {
        const container = refField.current;
        if (container) {
            const size = container.getBoundingClientRect();
            setPosField({ width: size.width, height: size.height });
        }
    }, []);
    return (
        <div
            ref={refField}
            style={{
                position: 'relative',
                width: '100vw',
                height: '100vh',
                background: 'gray',
            }}
        >
            <Ball left={2} top={0} speed={10} posField={posField} />
            <Ball left={3} top={0} speed={12} posField={posField} />
            <Ball left={5} top={0} speed={13} posField={posField} />
            <Ball left={6} top={0} speed={13} posField={posField} />
            <Ball left={7} top={0} speed={13} posField={posField} />
            <Ball left={8} top={0} speed={13} posField={posField} />
            <Ball left={9} top={0} speed={13} posField={posField} />
            <Ball left={10} top={0} speed={13} posField={posField} />
            <Ball left={11} top={0} speed={13} posField={posField} />
            <Ball left={21} top={2} speed={13} posField={posField} />
            <Ball left={0} top={3} speed={13} posField={posField} />
            <Ball left={0} top={4} speed={13} posField={posField} />
            <Ball left={0} top={5} speed={13} posField={posField} />
            <Ball left={0} top={6} speed={13} posField={posField} />
            <Ball left={33} top={7} speed={13} posField={posField} />
            <Ball left={0} top={8} speed={13} posField={posField} />
            <Ball left={355} top={9} speed={13} posField={posField} />
            <Ball left={10} top={10} speed={13} posField={posField} />
            <Ball left={120} top={11} speed={13} posField={posField} />
            <Ball left={0} top={12} speed={13} posField={posField} />
        </div>
    );
};
