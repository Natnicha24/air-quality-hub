import { useState } from "react"
import { useAirQuality } from "../../dashboard/hook/get-weather"
import FilterCard from "../components/filter-card"
import type { IProvinceCoord } from "../../dashboard/const/th_province"
import { THAILAND_PROVINCE_COORDS } from "../../dashboard/const/th_province"
import Pm10Table from "./components/pm10-table"

function Pm10() {
    const [province,setProvince]=useState<IProvinceCoord>(THAILAND_PROVINCE_COORDS[0]);
    const [from,setFrom]=useState<string>(new Date().toISOString().split('T')[0]);
    const [to,setTo]=useState<string>(new Date().toISOString().split('T')[0]);
    const { data,isLoading } = useAirQuality({
        latitude: province.latitude,
        longitude: province.longitude,
        hourly: ['pm10'],
        start_date: from || undefined,
        end_date: to || undefined,
        enabled:!!province&&!!from&&!!to
    })

    return (
        <div className={'space-y-5'}>
            <FilterCard 
            province={province} 
            setProvince={setProvince}
            from={from}
            setFrom={setFrom}
            to={to}
            setTo={setTo}
             />
            <Pm10Table data={data} loading={isLoading} />
        </div>
    )
}

export default Pm10