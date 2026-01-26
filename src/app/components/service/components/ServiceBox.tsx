
import Image from "next/image";

interface ServiceBoxProps {
    imag: string;
    title: string;
}

const ServiceBox = ({ imag, title }: ServiceBoxProps) => {
    return (
        <div className="flex flex-col justify-center items-center gap-5">
            <h1 className="text-2xl font-bold">{title}</h1>
            <Image src={imag} alt={title} width={500} height={500} />
        </div>
    );
};

export default ServiceBox;
