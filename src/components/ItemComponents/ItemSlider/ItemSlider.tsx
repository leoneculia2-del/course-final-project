import clsx from 'clsx';
import { SplideSlide } from '@splidejs/react-splide';

import CustomSlider from '../../UI/Slider/CustomSlider';
import { FC } from 'react';


const ItemSlider: FC<{ slides: string[] }> = ( { slides } ) => {
    return (
        <CustomSlider thumbnails>
            {slides.map(slide => (
                <SplideSlide key={slide} className={clsx("slide")} style={{
                    backgroundImage: `url(${slide ? slide : "https://media.istockphoto.com/id/1222357475/vector/image-preview-icon-picture-placeholder-for-website-or-ui-ux-design-vector-illustration.jpg?s=612x612&w=0&k=20&c=KuCo-dRBYV7nz2gbk4J9w1WtTAgpTdznHu55W9FjimE="})`,
                }}>
                </SplideSlide>
            ))}
        </CustomSlider> 
    );
};

export default ItemSlider;