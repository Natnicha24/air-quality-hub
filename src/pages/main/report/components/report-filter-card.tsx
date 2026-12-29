import { Button } from "@/components/ui/button";
import { Card, CardContent, CardTitle } from "@/components/ui/card";
import { type IProvinceCoord } from "../../dashboard/const/th_province";
import { useState } from "react";
import DatePickerInput from "@/components/shared/form-elements/default-inputs/date-picker-input";
import ProvinceDropdown from "../../air-quality/components/province-dropdown";

interface IReportFilterCard {
    province: IProvinceCoord;
    setProvince: (province: IProvinceCoord) => void;
    from: string;
    setFrom: (from: string) => void;
    to: string;
    setTo: (to: string) => void;
}

function ReportFilterCard({ province, setProvince, from, setFrom, to, setTo }: IReportFilterCard) {
    const [valueFrom, setValueFrom] = useState(from);
    const [valueTo, setValueTo] = useState(to);
    const [valueProvince, setValueProvince] = useState(province);

    const isDisabled = !valueFrom || !valueTo || !valueProvince;

    const handleSearch = () => {
        if (!valueFrom || !valueTo || !valueProvince) {
            return;
        }
        setFrom(valueFrom);
        setTo(valueTo);
        setProvince(valueProvince);
    }

    return (
        <Card>
            <CardTitle>Filter</CardTitle>
            <CardContent>
                <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4'>
                    <div className="space-y-2 col-span-1 md:col-span-2 lg:col-span-1">
                        <p className='text-sm'>Province</p>
                        <ProvinceDropdown value={valueProvince} setValue={setValueProvince} />
                    </div>
                    <div className="space-y-2 col-span-1 md:col-span-1 lg:col-span-1">
                        <p className='text-sm'>From</p>
                        <DatePickerInput value={valueFrom} onChange={setValueFrom} maxDate={valueTo.trim() || new Date().toISOString().split('T')[0]} />
                    </div>
                    <div className="space-y-2 col-span-1 md:col-span-1 lg:col-span-1">
                        <p className='text-sm'>To</p>
                        <DatePickerInput value={valueTo} onChange={setValueTo} minDate={valueFrom} maxDate={new Date().toISOString().split('T')[0]} />
                    </div>
                </div>
                <div className="flex justify-end mt-4">
                    <Button onClick={handleSearch} disabled={isDisabled}>Search</Button>
                </div>
            </CardContent>
        </Card>
    )
}

export default ReportFilterCard