import java.util.ArrayList;
import java.util.List;

public class Einkaufskorb {

    // Einkaufsliste
    private final List<String> liste;

    /**
     * Konstruktor
     * Erstellt eine leere Einkaufsliste.
     */
    public Einkaufskorb() {
        this.liste = new ArrayList<>();
    }

    /**
     * Fügt einen Artikel zur Einkaufsliste hinzu.
     *
     * @param item Artikelname
     */
    public void putItem(String item) {

        if (item == null || item.isBlank()) {
            System.out.println("Ungültiger Artikel.");
            return;
        }

        liste.add(item);

        System.out.println(item + " wurde hinzugefügt.");
    }

    /**
     * Gibt alle Artikel aus.
     */
    public void printItems() {

        if (liste.isEmpty()) {
            System.out.println("Der Einkaufskorb ist leer.");
            return;
        }

        System.out.println("Einkaufskorb:");

        for (String artikel : liste) {
            System.out.println("- " + artikel);
        }
    }

    /**
     * Anzahl der Artikel.
     */
    public int size() {
        return liste.size();
    }

    /**
     * Einkaufsliste zurückgeben.
     */
    public List<String> getItems() {
        return new ArrayList<>(liste);
    }
}
