# EnergyMind

**Je energieverbruik op één scherm in Home Assistant.** Elektriciteit, zon, gas en water, met het verbruik van nu, vandaag en deze maand. Voor elektriciteit zie je ook elk apparaat, elke fase en je piekvermogen. Je koppelt je eigen sensoren in het paneel, zonder YAML.

## Wat je ziet

- **Elektriciteit, gas en water**: nu, vandaag en deze maand, vergeleken met de laatste zeven dagen en met vorige maand.
- **Energiestroom**: wat er nu van het net en de zon komt, en welke apparaten het verbruiken.
- **Verbruik en zonne-energie**: per 5 minuten, per uur of per dag, met wat de zon dekte en wat je terugleverde.
- **Maanden vergelijken**: in de maandweergave vergelijk je met elke maand van het afgelopen jaar, voor het huis, gas, water en elk apparaat.
- **Piekvermogen**: het lopende kwartier, de maandpiek en het gemiddelde van de laatste 12 maanden (capaciteitstarief).
- **Fasen**: stroom, vermogen en spanning per fase, en welke het zwaarst belast is.
- **Apparaten**: verbruik, kosten en aandeel. Wat je niet apart meet, verschijnt als *niet gemeten*.

Onderdelen waarvoor je niets koppelt, blijven weg. Kleuren en licht of donker volgen je thema.

## Installatie

1. HACS → menu → *Aangepaste repositories* → voeg `https://github.com/BlazeOfFeathers/EnergyMind` toe als *Integratie*.
2. Installeer **EnergyMind** en herstart Home Assistant.
3. *Instellingen → Apparaten & diensten → Integratie toevoegen* → **EnergyMind**.
4. Open **EnergyMind** in de zijbalk.

Zonder HACS: kopieer `custom_components/energymind` naar `config/custom_components` en herstart.

## Sensoren koppelen

**Overnemen uit Energiedashboard** haalt je meters, zonnepanelen en apparaten op die je al in Home Assistant hebt ingesteld. Je kiest zelf wat je overneemt. Komt er later een apparaat bij, gebruik dan dezelfde knop of *Apparaat toevoegen*.

| Wat | Sensoren |
| --- | --- |
| Elektriciteitsmeter | vermogen (positief is afname), teller afname en teruglevering in kWh, prijs |
| Zonnepanelen | vermogen en teller in kWh |
| Gas en water | meterstand in m³ of liter, eventueel een debiet |
| Fase | vermogen, stroom, spanning, teller |
| Apparaat | vermogen, teller in kWh, of één van beide |

- **Dag- en nachtteller**: voeg twee elektriciteitsmeters toe, elk met een eigen teller en prijs. Koppel de vermogenssensor maar bij één van beide.
- **Apparaat achter een ander apparaat** (bijvoorbeeld een stekker achter een gemeten kring): vul *Gemeten achter* in, dan telt het niet dubbel.
- **Dynamisch tarief**: kies een prijssensor in plaats van een vaste prijs.
- **Statistieken**: een sensor heeft een `state_class` nodig, anders bewaart Home Assistant geen historiek. In de instellingen zie je welke sensoren dat missen.

## Standaardweergave

Bij *Instellingen → Algemeen* kiest een beheerder of de grafieken openen op *Nu*, *Vandaag* of *Maand*. Dat geldt voor alle gebruikers; iedereen kan daarna zelf wisselen.

## Maanden vergelijken

Kies in de maandweergave een vorige maand. EnergyMind vergelijkt de dagen tot en met vandaag met dezelfde dagen van die maand. Dat kan voor de maanden waarvan Home Assistant statistieken heeft. Ontbreken er dagen, dan verschijnt er geen percentage.

## Maandpiek

EnergyMind meet de kwartierpiek zelf uit het vermogen van je elektriciteitsmeter, vanaf de installatie. Vorige maanden vul je aan van je factuur. Geeft je digitale meter de maandpiek zelf door, koppel dan die sensor.

## Eigen sensoren

Voor je automaties: vermogen van het huis, niet gemeten vermogen, kwartiergemiddelde, verwacht kwartiergemiddelde en maandpiek.

## Nog niet

Een thuisbatterij wordt nog niet meegerekend.

## Ontwikkelen

```
pip install -r requirements-dev.txt && ruff check . && pytest
cd frontend && npm ci && npm test && npm run build
```

De gebouwde `energymind-panel.js` hoort mee in de commit. Een nieuwe versie zet je in `manifest.json` en `const.py`; de release volgt vanzelf.

De stijl is geïnspireerd op [RoomMind](https://github.com/snazzybean/roommind).
