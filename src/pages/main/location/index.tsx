import { Card } from "@/components/ui/card";
import { useAirQuality } from "../dashboard/hook/get-weather"
import LocationFilterCard from "./components/location-filter-card"
import LocationTable from "./components/location-table"
import { useState } from "react"

function LocationPage() {
    const [latitude, setLatitude] = useState<string | null>(null);
    const [longitude, setLongitude] = useState<string | null>(null);
    const [from, setFrom] = useState<string|null>(null);
    const [to, setTo] = useState<string|null>(null);

    const { data, isLoading } = useAirQuality({
        latitude: 0,
        longitude: 0,
        hourly: ['pm10', 'pm2_5', 'carbon_monoxide', 'nitrogen_dioxide', 'ozone', 'carbon_dioxide', 'dust', 'uv_index'],
        past_days: 1,
        forecast_days: 0,
        isDashBoard: true,
        enabled: !!latitude && !!longitude && !!from && !!to
    })

    const ShowLocationTable = () => {
        if (!latitude || !longitude || !from || !to) {
            return (
                <Card>
                    <p className='text-center text-gray-500'>Please Enter Location and Date Range</p>
                </Card>
            )
        }
        return (
            <LocationTable data={data} loading={isLoading} />
        )
    }

    return (
        <div className='space-y-5'>
            <LocationFilterCard
                latitude={latitude}
                longitude={longitude}
                from={from}
                to={to}
                setLatitude={setLatitude}
                setLongitude={setLongitude}
                setFrom={setFrom}
                setTo={setTo}
            />
            <ShowLocationTable />
        </div>
    )
}

export default LocationPage