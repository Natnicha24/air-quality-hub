import DatePickerInput from "@/components/shared/form-elements/default-inputs/date-picker-input";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { useState } from "react";

interface ILocationFilterCard {
    latitude: string | null;
    setLatitude: (latitude: string | null) => void;
    longitude: string | null;
    setLongitude: (longitude: string | null) => void;
    from: string | null;
    setFrom: (from: string) => void;
    to: string | null;
    setTo: (to: string) => void;
}

function LocationFilterCard({ latitude, longitude, from, to, setLatitude, setLongitude, setFrom, setTo }: ILocationFilterCard) {
    const [valueLatitude, setValueLatitude] = useState(latitude || "");
    const [valueLongitude, setValueLongitude] = useState(longitude || "");
    const [valueFrom, setValueFrom] = useState(from || '');
    const [valueTo, setValueTo] = useState(to || '');

    const isDisabled = !valueLatitude.trim() || !valueLongitude.trim() || !valueFrom.trim() || !valueTo.trim();

    const handleSearch = () => {
        setLatitude(valueLatitude.trim() || null);
        setLongitude(valueLongitude.trim() || null);
        setFrom(valueFrom);
        setTo(valueTo);
    };

    return (
        <Card>
            <CardTitle>Filter</CardTitle>
            <CardContent>
                <div className='grid grid-cols-1 lg:grid-cols-2 gap-4'>
                    <div className="space-y-2">
                        <p className='text-sm'>Latitude</p>
                        <Input type="text" placeholder="Enter latitude" value={valueLatitude} onChange={(e) => setValueLatitude(e.target.value)} />
                    </div>
                    <div className="space-y-2">
                        <p className='text-sm'>Longitude</p>
                        <Input type="text" placeholder="Enter longitude" value={valueLongitude} onChange={(e) => setValueLongitude(e.target.value)} />
                    </div>
                    <div className="space-y-2">
                        <p className='text-sm'>From</p>
                        <DatePickerInput value={valueFrom} onChange={setValueFrom} maxDate={valueTo.trim() || new Date().toISOString().split('T')[0]} />
                    </div>
                    <div className="space-y-2">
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

export default LocationFilterCard