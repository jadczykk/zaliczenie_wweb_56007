import Link from "next/link";

interface ButtonComponentProps {
    text: string;
    link: string;
}

const ButtonComponent = ({ text, link }: ButtonComponentProps) => {
    return (
        <Link 
            style={{ opacity: 1 }}
            href={link}
            className="inline-block bg-[#3b3b3b] text-white font-bold px-4 py-2 border border-black !opacity-100 hover:bg-[#4a4a4a] transition-colors"
        >


            {text}
        </Link>
    );
};

export default ButtonComponent;
