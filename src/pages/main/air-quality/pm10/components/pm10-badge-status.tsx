import { Badge } from "@/components/ui/badge"

interface IPm10BadgeStatus {
    pm10: number | null
}

function Pm10BadgeStatus({ pm10 }: IPm10BadgeStatus) {
    if (pm10 === null || pm10 === undefined) {
        return <Badge variant="light" color="gray">-</Badge>
    }
    if (pm10 < 51) {
        return <Badge variant="light" color="primary">Very Good</Badge>
    }
    else if (pm10 < 81) {
        return <Badge variant="light" color="success">Good</Badge>
    }
    else if (pm10 < 121) {
        return <Badge variant="light" color="gray">Moderate</Badge>
    }
    else if (pm10 < 181) {
        return <Badge variant="light" color="warning">Unhealthy</Badge>
    }
    else if (pm10 > 180) {
        return <Badge variant="light" color="error">Very Unhealthy</Badge>
    }
    else {
        return <Badge variant="light" color="gray">-</Badge>
    }
}

export default Pm10BadgeStatus