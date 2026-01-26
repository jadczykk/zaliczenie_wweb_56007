import { boxes } from "@/app/data/boxes";
import IconBox from "./components/IconBox";
import UsTitle from "./components/UsTitle";

const Us = () => {
    return (
        <div className="w-full" id="o-nas">
            <div className="mx-auto max-w-[1240px]">
                <UsTitle />
                <div className="grid md:grid-cols-3 gap-5">
                    {boxes.map((box) => (
                        <IconBox key={box.id} icon={box.icon} title={box.title} description={box.description} />
                    ))}
                </div>
            </div>
        </div>
    )
}

export default Us;