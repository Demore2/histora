import SwiftUI
import WidgetKit

// Histora streak widget (iOS, 1.5.5). Mirrors the Android widget.
//
// This file does NOT compute anything. The app (src/widget/ios-widget.ts) writes a ready-made
// timeline as JSON into the shared App Group; here it is only decoded and drawn. Phases, colours and
// the sentences (already translated) all come from the JS side, so Android and iOS cannot drift apart.

let appGroup = "group.com.chronicles.historyapp"
let storageKey = "streakWidget"

// MARK: - Data (shape of the JSON written by ios-widget.ts)

struct Payload: Decodable {
    let v: Int
    let weekdagen: [String]
    let ingangen: [Ingang]
}

struct Ingang: Decodable {
    let t: Double          // epoch milliseconds from which this entry applies
    let fase: String       // gevierd, ochtend, middag, avond, paniek, ijs, skelet, slaap
    let dagen: Int
    let dagenTekst: String // "3 days"
    let zin: String
    let week: [Int]        // 7 days, Monday first: 0 nothing, 1 read, 2 frozen
    let vandaag: Int       // index of today in `week`
    let van: String        // gradient start "#RRGGBB"
    let naar: String       // gradient end
}

struct StreakEntry: TimelineEntry {
    let date: Date
    let ingang: Ingang
    let weekdagen: [String]
}

private func isNederlands() -> Bool {
    Locale.current.language.languageCode?.identifier == "nl"
}

/// Shown in the widget gallery and before the app has ever written data.
private let voorbeeld = StreakEntry(
    date: Date(),
    ingang: Ingang(
        t: 0, fase: "gevierd", dagen: 7,
        dagenTekst: isNederlands() ? "7 dagen" : "7 days",
        zin: isNederlands() ? "Streak gered!" : "Streak saved!",
        week: [1, 1, 1, 1, 1, 0, 0], vandaag: 4,
        van: "#5E9E6A", naar: "#3F7A4C"),
    weekdagen: isNederlands() ? ["M", "D", "W", "D", "V", "Z", "Z"] : ["M", "T", "W", "T", "F", "S", "S"])

private let leeg = StreakEntry(
    date: Date(),
    ingang: Ingang(
        t: 0, fase: "slaap", dagen: 0,
        dagenTekst: isNederlands() ? "0 dagen" : "0 days",
        zin: isNederlands() ? "Open Histora" : "Open Histora",
        week: [0, 0, 0, 0, 0, 0, 0], vandaag: 0,
        van: "#4F5E8C", naar: "#2E385C"),
    weekdagen: voorbeeld.weekdagen)

// MARK: - Provider

struct Provider: TimelineProvider {
    func placeholder(in context: Context) -> StreakEntry { voorbeeld }

    func getSnapshot(in context: Context, completion: @escaping (StreakEntry) -> Void) {
        completion(context.isPreview ? voorbeeld : (lees().first ?? leeg))
    }

    func getTimeline(in context: Context, completion: @escaping (Timeline<StreakEntry>) -> Void) {
        let entries = lees()
        if entries.isEmpty {
            completion(Timeline(entries: [leeg], policy: .after(Date().addingTimeInterval(3600))))
            return
        }
        // After the last planned entry, look again (the app normally rewrites the list long before).
        let einde = entries.last!.date.addingTimeInterval(3600)
        completion(Timeline(entries: entries, policy: .after(einde)))
    }

    /// Entries from the shared storage. The first one applies *now*: the latest entry that has already begun.
    private func lees() -> [StreakEntry] {
        guard
            let tekst = UserDefaults(suiteName: appGroup)?.string(forKey: storageKey),
            let data = tekst.data(using: .utf8),
            let payload = try? JSONDecoder().decode(Payload.self, from: data),
            payload.v == 1,
            !payload.ingangen.isEmpty
        else { return [] }

        let nu = Date()
        let gesorteerd = payload.ingangen.sorted { $0.t < $1.t }
        var huidig = gesorteerd[0]
        var toekomst: [Ingang] = []
        for ingang in gesorteerd {
            if Date(timeIntervalSince1970: ingang.t / 1000) <= nu { huidig = ingang } else { toekomst.append(ingang) }
        }
        var lijst = [StreakEntry(date: nu, ingang: huidig, weekdagen: payload.weekdagen)]
        for ingang in toekomst {
            lijst.append(StreakEntry(date: Date(timeIntervalSince1970: ingang.t / 1000), ingang: ingang, weekdagen: payload.weekdagen))
        }
        return lijst
    }
}

// MARK: - Views

extension Color {
    init(hex: String) {
        let s = hex.trimmingCharacters(in: CharacterSet(charactersIn: "#"))
        var rgb: UInt64 = 0
        Scanner(string: s).scanHexInt64(&rgb)
        self.init(
            red: Double((rgb >> 16) & 0xFF) / 255,
            green: Double((rgb >> 8) & 0xFF) / 255,
            blue: Double(rgb & 0xFF) / 255)
    }
}

struct WeekBalk: View {
    let entry: StreakEntry
    var body: some View {
        HStack(spacing: 5) {
            ForEach(0..<7, id: \.self) { i in
                let stand = i < entry.ingang.week.count ? entry.ingang.week[i] : 0
                VStack(spacing: 2) {
                    Text(i < entry.weekdagen.count ? entry.weekdagen[i] : "")
                        .font(.system(size: 9, weight: .semibold))
                        .foregroundColor(.white.opacity(i == entry.ingang.vandaag ? 1 : 0.7))
                    ZStack {
                        Circle().fill(.white.opacity(stand == 0 ? 0.22 : 1))
                        if stand == 1 {
                            Image(systemName: "checkmark").font(.system(size: 8, weight: .heavy))
                                .foregroundColor(Color(hex: entry.ingang.naar))
                        } else if stand == 2 {
                            Image(systemName: "snowflake").font(.system(size: 8, weight: .heavy))
                                .foregroundColor(Color(hex: entry.ingang.naar))
                        }
                    }
                    .frame(width: 16, height: 16)
                }
            }
        }
    }
}

struct StreakWidgetView: View {
    @Environment(\.widgetFamily) var family
    let entry: StreakEntry

    var body: some View {
        let fox = Image("fox_\(entry.ingang.fase)").resizable().scaledToFit()
        Group {
            if family == .systemMedium {
                HStack(spacing: 8) {
                    VStack(alignment: .leading, spacing: 4) {
                        kop
                        Text(entry.ingang.zin)
                            .font(.system(size: 14, weight: .medium))
                            .foregroundColor(.white.opacity(0.9))
                            .lineLimit(2)
                        Spacer(minLength: 2)
                        WeekBalk(entry: entry)
                    }
                    Spacer(minLength: 0)
                    fox.frame(maxWidth: 120)
                }
            } else {
                ZStack(alignment: .bottomTrailing) {
                    fox.frame(width: 84, height: 84).offset(x: 6, y: 6)
                    VStack(alignment: .leading, spacing: 2) {
                        kop
                        Text(entry.ingang.zin)
                            .font(.system(size: 12, weight: .medium))
                            .foregroundColor(.white.opacity(0.9))
                            .lineLimit(2)
                            .frame(maxWidth: 110, alignment: .leading)
                        Spacer(minLength: 0)
                    }
                    .frame(maxWidth: .infinity, maxHeight: .infinity, alignment: .topLeading)
                }
            }
        }
        .widgetURL(URL(string: "historyapp://"))
        .containerBackground(for: .widget) {
            LinearGradient(
                colors: [Color(hex: entry.ingang.van), Color(hex: entry.ingang.naar)],
                startPoint: .topLeading, endPoint: .bottomTrailing)
        }
    }

    private var kop: some View {
        HStack(spacing: 4) {
            Image(systemName: "flame.fill").foregroundColor(.white).font(.system(size: 18))
            Text(entry.ingang.dagenTekst)
                .font(.system(size: 22, weight: .heavy, design: .rounded))
                .foregroundColor(.white)
                .minimumScaleFactor(0.6)
                .lineLimit(1)
        }
    }
}

// MARK: - Widget

struct StreakWidget: Widget {
    // Must equal WIDGET_KIND in src/widget/ios-widget.ts (reloadWidget).
    let kind = "StreakWidget"

    var body: some WidgetConfiguration {
        StaticConfiguration(kind: kind, provider: Provider()) { entry in
            StreakWidgetView(entry: entry)
        }
        .configurationDisplayName(isNederlands() ? "Histora streak" : "Histora streak")
        .description(isNederlands()
            ? "Je leesstreak en de vos, die zenuwachtiger wordt naarmate het middernacht wordt."
            : "Your reading streak and the fox, who gets more worried as midnight comes closer.")
        .supportedFamilies([.systemSmall, .systemMedium])
    }
}

@main
struct HistoraWidgets: WidgetBundle {
    var body: some Widget {
        StreakWidget()
    }
}
