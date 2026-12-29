import { Button } from "@/components/ui/button";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown";
import { ChevronDownIcon } from "@/icons";
import { THAILAND_PROVINCE_COORDS, type IProvinceCoord } from "../../dashboard/const/th_province";

interface IProvinceDropdown {
    value: IProvinceCoord;
    setValue: (value: IProvinceCoord) => void;
}

function ProvinceDropdown({ value, setValue }: IProvinceDropdown) {
    const province_option = [...THAILAND_PROVINCE_COORDS];

    return (
        <DropdownMenu>
            <DropdownMenuTrigger
                className="w-full"
                render={
                    <Button variant="outline" className="w-full justify-between mb-0 overflow-hidden truncate">
                        {value ? <p className='truncate'>{value.nameEn}</p> : <p className='text-gray-400'>Choose Province</p>}
                        <ChevronDownIcon />
                    </Button>
                }
            />
            <DropdownMenuContent className={'w-(--anchor-width) min-w-0'}>
                {province_option.map((province) => (
                    <DropdownMenuItem key={province.nameEn} onClick={() => setValue(province)}>
                        {province.nameEn}
                    </DropdownMenuItem>
                ))}
            </DropdownMenuContent>
        </DropdownMenu>
    )
}

export default ProvinceDropdown