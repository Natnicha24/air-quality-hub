import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown";
import { ChevronDownIcon } from "@/icons";
import { THAILAND_PROVINCE_COORDS, type IProvinceCoord } from "@/pages/main/dashboard/const/th_province";
import { Scale } from "lucide-react";
import { useState } from "react";

interface ISearchCompare {
    firstValue: IProvinceCoord | null;
    setFirstValue: (value: IProvinceCoord | null) => void
    secondValue: IProvinceCoord | null;
    setSecondValue: (value: IProvinceCoord | null) => void
}

function SearchCompare({ firstValue, setFirstValue, secondValue, setSecondValue }: ISearchCompare) {
    const province_option = [...THAILAND_PROVINCE_COORDS];
    const [valueFirstProvince, setValueFirstProvince] = useState<IProvinceCoord | null>(firstValue);
    const [valueSecondProvince, setValueSecondProvince] = useState<IProvinceCoord | null>(secondValue);


    const handleCompare = () => {
        if (!valueFirstProvince || !valueSecondProvince) {
            return;
        }
        setFirstValue(valueFirstProvince);
        setSecondValue(valueSecondProvince);
    }

    return (
        <Card>
            <CardContent className='space-y-3'>
                <div className="w-full grid grid-cols-1 lg:grid-cols-5 gap-5 lg:gap-2">
                    <div className="col-span-2 md:col-span-1 lg:col-span-2">
                        <DropdownMenu>
                            <DropdownMenuTrigger
                                className="w-full"
                                render={
                                    <Button variant="outline" className="w-full justify-between overflow-hidden">
                                        <span className="truncate">
                                            {valueFirstProvince ? valueFirstProvince.nameEn : "Choose Province"}
                                        </span>
                                        <ChevronDownIcon className="shrink-0" />
                                    </Button>
                                }
                            />
                            <DropdownMenuContent className={'w-(--anchor-width) min-w-0'}>
                                {province_option.map((province) => (
                                    <DropdownMenuItem key={province.nameEn} onClick={() => setValueFirstProvince(province)}>
                                        {province.nameEn}
                                    </DropdownMenuItem>
                                ))}
                            </DropdownMenuContent>
                        </DropdownMenu>
                    </div>
                    <div className="col-span-1 md:col-span-1 lg:col-span-1 flex items-center justify-center">
                        <Scale className='w-6 h-6' />
                    </div>
                    <div className="col-span-2 md:col-span-1 lg:col-span-2">
                        <DropdownMenu>
                            <DropdownMenuTrigger
                                className="w-full"
                                render={
                                    <Button variant="outline" className="w-full justify-between overflow-hidden">
                                        <span className="truncate">
                                            {valueSecondProvince ? valueSecondProvince.nameEn : "Choose Province"}
                                        </span>
                                        <ChevronDownIcon className="shrink-0" />
                                    </Button>
                                }
                            />
                            <DropdownMenuContent className={'w-(--anchor-width) min-w-0'}>
                                {province_option.map((province) => (
                                    <DropdownMenuItem key={province.nameEn} onClick={() => setValueSecondProvince(province)}>
                                        {province.nameEn}
                                    </DropdownMenuItem>
                                ))}
                            </DropdownMenuContent>
                        </DropdownMenu>
                    </div>
                </div>
                <Button className='w-full' disabled={!valueFirstProvince || !valueSecondProvince} onClick={handleCompare}>Compare</Button>
            </CardContent>
        </Card >
    );
}

export default SearchCompare