
import Image from "next/image";

interface IconBoxProps {
    icon: string;
    title: string;
    description: string;
}

const IconBox = ({ icon, title, description }: IconBoxProps) => {
    return (
        <div className="flex flex-col justify-center items-center gap-5">
            <h1 className="text-2xl font-bold">{title}</h1>
            <Image src={icon} alt={title} width={25} height={25} />
            <p className="text-center">{description}</p>
        </div>
    );
};

export default IconBox;
