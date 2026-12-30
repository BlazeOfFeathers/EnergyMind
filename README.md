# EnergyMind

**Je energieverbruik op één scherm in Home Assistant.** Elektriciteit, zon, gas en water, met het verbruik van nu, vandaag en deze maand. Voor elektriciteit zie je ook elk apparaat, elke fase en je piekvermogen. Je koppelt je eigen sensoren in het paneel, zonder YAML.

## Wat je ziet

- **Elektriciteit**: per 5 minuten, per uur of per dag, met wat van het net en van de zon kwam en wat je terugleverde.
- **Zonneproductie, gas en water**: elk een staafgrafiek van het laatste uur, vandaag of deze maand, vergeleken met de laatste zeven dagen en met vorige maand.
- **Energiestroom**: wat er nu van het net en de zon komt, en welke apparaten het verbruiken.
- **Maanden vergelijken**: in de maandweergave vergelijk je met elke maand van het afgelopen jaar, voor het huis, gas, water en elk apparaat.
- **Kosten**: wat stroom, gas en water kosten, vandaag, deze maand en tegenover een vorige maand, met de vergoeding voor teruglevering en het capaciteitstarief.
- **Slimme meldingen**: een bericht op je gsm als het een goed moment is om de vaatwasser, wasmachine of droogkast te starten.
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

## Vandaag, maand en terug in de tijd

Elk kader toont ofwel nu, ofwel de gekozen periode, nooit door elkaar. *Energiestroom*, *Verbruik op dit moment*, *Goed moment om te starten* en *Belasting per fase* tonen altijd nu en dragen het label *Nu*. In het kader *Periode* kies je *Vandaag* of *Maand*. Met de pijltjes ga je naar vorige dagen of maanden, en via de datum spring je er rechtstreeks naartoe. *Elektriciteit*, *Zonneproductie*, *Gas*, *Water*, *Kosten* en *Elektriciteit per apparaat* volgen die keuze. *Piekvermogen* toont dit kwartier en de maandpieken. Je kan zo ver terug als Home Assistant statistieken heeft.

## Indeling

Met het potlood rechtsboven op het overzicht verandert een beheerder de volgorde: versleep de kaders, ook dat van de periode, met de muis of met je vinger aan de titelbalk. Per kader kies je ook de breedte: 1/3, 1/2, 2/3 of de volledige rij. Met *Auto* vult een kader de plaats die op de rij over is. Een kader dat je niet nodig hebt, verberg je met het oog. Het komt dan bovenaan bij de verborgen kaders te staan, waar je het met één tik terugzet. Met het plusje laat je na een kader een plaats leeg, die je ook kan verslepen en een breedte geeft. Op een tablet passen er twee naast elkaar, op een gsm staan ze onder elkaar, en daar vallen de lege plaatsen weg. Je kiest er ook of het overzicht opent op vandaag of op de maand. De indeling geldt voor alle gebruikers.

## Maanden vergelijken

Kies bij *Maand* in het kader *Periode* met welke vorige maand je vergelijkt. Die keuze geldt voor alle kaders. Bij *Vandaag* vergelijken de kaders met je gebruikelijke verbruik. EnergyMind vergelijkt de dagen tot en met vandaag met dezelfde dagen van die maand. Dat kan voor de maanden waarvan Home Assistant statistieken heeft. Ontbreken er dagen, dan verschijnt er geen percentage.

## Kosten

Bij *Instellingen → Prijzen en kosten* geef je elke meter een prijs per kWh of m³: een vast bedrag of een prijssensor (ook per MWh of in cent). Gebruik je [SolarMind](https://github.com/BlazeOfFeathers/SolarMind), dan neem je met één knop de prijssensoren daarvan over, met je vaste prijs, spotprijs of maandgemiddelde.

- **Prijssensor**: elke dag telt aan de gemiddelde prijs van die dag, en vandaag per uur. Voor dagen waarvan Home Assistant geen prijs bewaarde, geldt de prijs van nu. Een voorlopig maandgemiddelde uit SolarMind wordt achteraf niet herrekend.
- **Vaste prijs**: geldt ook voor het verleden. Wijzig je hem, dan veranderen de kosten van vorige maanden mee.
- **Capaciteitstarief**: maandpiek (of het minimum) × prijs per kW per jaar ÷ 12, zoals in SolarMind.

Bij de apparaten staat het hele verbruik aan je gemiddelde stroomprijs, ook het deel dat van de zon kwam. Dat totaal kan dus hoger zijn dan de kost van het net.

Vaste vergoedingen van je leverancier zitten er niet in.

## Slimme meldingen

Bij *Instellingen → Slimme meldingen* kiest een beheerder welke toestellen meedoen en wat een goed moment is. In het tabblad *Meldingen* stelt elke gebruiker, ook zonder beheerdersrechten, de eigen meldingen in: aan of uit, over welke toestellen, op welke gsm en tussen welke uren. Je ziet er alleen de gsm waarop je met je eigen account aangemeld bent; een beheerder kan ook andere meldingsdiensten kiezen. EnergyMind geeft alleen advies en schakelt niets. Een toestel heeft een vermogenssensor nodig, zodat EnergyMind ziet of het al draait.

Het is een goed moment als:

- het zonne-overschot van de laatste tien minuten minstens 80% van het vermogen van het toestel dekt (aan te passen), of een kWh hoogstens de prijs kost die je instelt;
- starten je maandpiek niet kan verhogen;
- het toestel vandaag nog niet draaide.

Je krijgt hoogstens één melding per toestel per dag, binnen je eigen uren (standaard 8 tot 21 uur). Is er niet genoeg zon voor twee toestellen, dan krijgt het bovenste in je lijst voorrang. EnergyMind weet niet of er was of vaat klaarstaat.

Stuurt [SolarMind](https://github.com/BlazeOfFeathers/SolarMind) je boiler of laadpaal, kies dan zijn sensor voor het overschot. Anders lijkt er geen zon over te zijn terwijl die naar je boiler of auto gaat.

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
