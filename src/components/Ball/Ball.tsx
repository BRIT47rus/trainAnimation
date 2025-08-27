import { useEffect, useRef, useState, type FC } from 'react';

interface Props {
    top?: number;
    left?: number;
    speed?: number;
    size?: number;
    posField: { width: number; height: number };
}
export const Ball: FC<Props> = ({
    left = 100,
    top = 100,
    speed = 2,
    size = 50,
    posField,
}) => {
    const ref = useRef<HTMLDivElement | null>(null);

    // позиция шарика (верхний-левый угол)
    const [pos, setPos] = useState({ x: left, y: top });

    // скорость по оси X и Y
    const vel = useRef({ x: speed, y: speed });

    useEffect(() => {
        let mounted = true;
        let raf = 0;

        const loop = () => {
            // обновление позиции
            setPos((prev) => {
                // если компонент выключен, не обновляем
                if (!mounted) return prev;

                let nx = prev.x + vel.current.x;
                let ny = prev.y + vel.current.y;

                const maxX = posField.width - size;
                const maxY = posField.height - size;

                // столкновение по X
                if (nx <= 0) {
                    nx = 0;
                    vel.current.x *= -1;
                } else if (nx >= maxX) {
                    nx = maxX;
                    vel.current.x *= -1;
                }

                // столкновение по Y
                if (ny <= 0) {
                    ny = 0;
                    vel.current.y *= -1;
                } else if (ny >= maxY) {
                    ny = maxY;
                    vel.current.y *= -1;
                }

                return { x: nx, y: ny };
            });

            raf = requestAnimationFrame(loop);
        };

        raf = requestAnimationFrame(loop);
        return () => {
            mounted = false;
            cancelAnimationFrame(raf);
        };
    }, [posField.width, posField.height, size]);

    return (
        <div
            ref={ref}
            style={{
                background: 'red',
                width: size,
                height: size,
                borderRadius: '50%',
                position: 'absolute',
                left: pos.x,
                top: pos.y,
            }}
        />
    );
};
