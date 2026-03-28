import WeatherCard from "../components/weatherCard";
import styled from "styled-components";
import { Weather } from "@/app/interfaces/weather";

const StyledWrapper = styled.main`
    width: 100%;
    padding: 2rem 5rem;
    background-color: #457b9d;
    min-height: 100vh;
    box-sizing: border-box;
`;

const StyledTitle = styled.h1`
    font-size: 2rem;
    color: white;
    margin-bottom: 1.5rem;
    font-weight: bold;
    text-transform: capitalize;
    text-align: center;
`;

const StyledDiv = styled.div`
    display: flex;
    flex-flow: row wrap;
    gap: 1rem;
    justify-content: center;

`;

async function getWeatherData(city: string) {
    const res = await fetch(
        `https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/${city}?unitGroup=metric&include=days&key=${process.env.API_KEY}&contentType=json`
    );

    if (!res.ok) {
        return null;
    }

    return res.json();
}

export default async function CityPage({ params }: { params: Promise<{ city: string }> }) {
    const { city } = await params;
    const data = await getWeatherData(city);

    if (!data) return <div>Error: Failed to load weather.</div>;

    const days = data?.days || [];

    return (
        <StyledWrapper>
            <StyledTitle> {city}</StyledTitle>
            <StyledDiv>
                {days.map((weather: Weather, i: number) => (
                    <WeatherCard
                        key={i}
                        datetime={weather.datetime}
                        conditions={weather.conditions}
                        description={weather.description}
                        tempmin={weather.tempmin}
                        tempmax={weather.tempmax}
                        humidity={weather.humidity}
                        windspeed={weather.windspeed}
                        uvindex={weather.uvindex}
                    />
                ))}
            </StyledDiv>
        </StyledWrapper>
    );
}