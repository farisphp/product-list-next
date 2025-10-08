import { Card, CardContent } from "@/components/ui/card";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import Image from "next/image";

interface ImageCarousel {
  images: string[];
  title: string;
}

export function ImageCarousel({ images, title }: ImageCarousel) {
  return (
    <Carousel className="w-full max-w-xs">
      <CarouselContent>
        {images.map((image) => (
          <CarouselItem key={image}>
            <div className="p-1">
              <Card>
                <CardContent className="flex aspect-square items-center justify-center p-6 relative">
                  <Image src={image} alt={`Image ${title}`} fill />
                </CardContent>
              </Card>
            </div>
          </CarouselItem>
        ))}
      </CarouselContent>
      <CarouselPrevious />
      <CarouselNext />
    </Carousel>
  );
}
