FROM mcr.microsoft.com/dotnet/sdk:8.0 AS build
WORKDIR /src

COPY ["PokemonTeamBuilderApi.csproj", "./"]
RUN dotnet restore "./PokemonTeamBuilderApi.csproj"

COPY . .
RUN dotnet build "PokemonTeamBuilderApi.csproj" -c Release -o /app/build
RUN dotnet publish "PokemonTeamBuilderApi.csproj" -c Release -o /app/publish

FROM mcr.microsoft.com/dotnet/aspnet:8.0 AS base
WORKDIR /app
EXPOSE 8080

COPY --from=build /app/publish .
ENTRYPOINT ["dotnet", "PokemonTeamBuilderApi.dll"]
