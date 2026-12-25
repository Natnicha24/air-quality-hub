import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown";
import { ChevronDownIcon } from "@/icons";
import { THAILAND_PROVINCE_COORDS, type IProvinceCoord } from "../const/th_province";

interface ISearchDropDown {
    value: IProvinceCoord;
    setValue: (value: IProvinceCoord) => void;
}
function SearchDropDown({ value, setValue }: ISearchDropDown) {
    const province_option = [...THAILAND_PROVINCE_COORDS];

    return (
        <Card>
            <CardContent>
                <DropdownMenu>
                    <DropdownMenuTrigger
                        className="w-full"
                        render={
                            <Button variant="outline" className="w-full justify-between">
                                {value ? value.nameEn : "เลือกจังหวัด"}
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
            </CardContent>
        </Card >
    );
}

export default SearchDropDown;