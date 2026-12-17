/* GOAT NSI · codes écrits en classe, toujours visibles dans /codes/ (les plus récents d'abord).
   d : date (AAAA-MM-JJ) · t : titre de la séance · u : étape du parcours (facultatif) · p : [titre, code Python]. */
window.GOAT_CODES = [
  { d: "2026-12-16", t: "Fonctions classiques sur les listes", u: "classiques", p: [
    ["1) Somme des valeurs d'une liste", `def somme(liste):
    """Renvoie la somme des valeurs de la liste."""
    total = 0
    for valeur in liste:
        total = total + valeur
    return total


print(somme([4, 10, 6]))   # 20
print(somme([]))           # 0`],
    ["2) Moyenne pondérée", `def moyenne_ponderee(notes, coefs):
    """Renvoie la moyenne des notes, chaque note comptant autant de fois que son coefficient.
    notes et coefs ont la même longueur ; la somme des coefficients n'est pas nulle."""
    total = 0
    somme_coefs = 0
    for i in range(len(notes)):
        total = total + notes[i] * coefs[i]
        somme_coefs = somme_coefs + coefs[i]
    return total / somme_coefs


print(moyenne_ponderee([12, 15, 8], [1, 2, 1]))   # 12.5`],
    ["3) Nombre d'occurrences d'une valeur", `def occurrences(valeur, liste):
    """Renvoie le nombre de fois où valeur apparaît dans la liste."""
    compteur = 0
    for element in liste:
        if element == valeur:
            compteur = compteur + 1
    return compteur


print(occurrences(3, [3, 1, 3, 5, 3]))   # 3
print(occurrences(7, [3, 1, 3]))         # 0`],
    ["4) Valeur maximale d'une liste", `def maximum(liste):
    """Renvoie la plus grande valeur d'une liste non vide."""
    plus_grand = liste[0]
    for valeur in liste:
        if valeur > plus_grand:
            plus_grand = valeur
    return plus_grand


print(maximum([4, 18, 7, 12]))   # 18
print(maximum([-5, -2, -9]))     # -2`],
    ["5) Trier les valeurs d'une liste (tri par sélection)", `def tri_selection(liste):
    """Renvoie une nouvelle liste avec les valeurs triées dans l'ordre croissant."""
    t = list(liste)                      # copie : la liste de départ n'est pas modifiée
    for i in range(len(t) - 1):
        i_min = i                        # position du plus petit parmi t[i], t[i+1], ...
        for j in range(i + 1, len(t)):
            if t[j] < t[i_min]:
                i_min = j
        t[i], t[i_min] = t[i_min], t[i]  # on le met à sa place
    return t


print(tri_selection([5, 2, 9, 1, 7]))   # [1, 2, 5, 7, 9]`]
  ] }
];
