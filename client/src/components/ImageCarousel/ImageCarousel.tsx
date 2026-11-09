import { useState } from "react";
import "./imageCarousel.css";

type ImageType = {
	url: string;
	alt: string;
};

type ImageCarouselProps = {
	images: ImageType[];
};

const ImageCarousel = ({ images }: ImageCarouselProps) => {
	const [currentIndex, setCurrentIndex] = useState(0);

	if (!images.length) return null;

	const currentImage = images[currentIndex];

	const goPrevious = () => {
		setCurrentIndex((prevIndex) =>
			prevIndex === 0 ? images.length - 1 : prevIndex - 1,
		);
	};

	const goNext = () => {
		setCurrentIndex((prevIndex) =>
			prevIndex === images.length - 1 ? 0 : prevIndex + 1,
		);
	};

	return (
		<div className="imageCarousel">
			<img src={currentImage.url} alt={currentImage.alt} />

			{images.length > 1 && (
				<div className="carouselControls">
					<button type="button" onClick={goPrevious}>
						Previous
					</button>

					<span>
						{currentIndex + 1} / {images.length}
					</span>

					<button type="button" onClick={goNext}>
						Next
					</button>
				</div>
			)}
		</div>
	);
};

export default ImageCarousel;
