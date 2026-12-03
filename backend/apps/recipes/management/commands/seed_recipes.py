
from django.core.management.base import BaseCommand
from apps.recipes.models import Recipe


SAMPLES = [
    # BREAKFAST
    dict(
        title_en="Poha",
        title_hi="पोहा",
        cuisine="Indian",
        region="Maharashtrian",
        category="Breakfast",
        diet="vegetarian",
        prep_minutes=10,
        cook_minutes=15,
        servings=2,
        calories_per_serving=250,
        description_en="A light flattened rice breakfast with peanuts and curry leaves.",
        ingredients=[
            {"name": "flattened rice", "quantity": 150, "unit": "g"},
            {"name": "onion", "quantity": 1, "unit": "medium"},
        ],
        instructions_en=[
            "Rinse flattened rice briefly and drain.",
            "Temper mustard seeds, curry leaves and onion.",
            "Fold in poha and season to taste.",
        ],
        instructions_hi=[
            "पोहा को हल्के हाथों से धोकर पानी निकाल दें।",
            "एक कड़ाही में राई, करी पत्ता और प्याज़ का तड़का लगाएँ।",
            "पोहा डालें, स्वादानुसार नमक और मसाले मिलाएँ और अच्छी तरह पकाएँ।",
        ],
    ),

    # MAIN COURSE
    dict(
        title_en="Paneer Butter Masala",
        title_hi="पनीर बटर मसाला",
        cuisine="Indian",
        region="Punjabi",
        category="Main Course",
        diet="vegetarian",
        prep_minutes=15,
        cook_minutes=25,
        servings=2,
        calories_per_serving=360,
        description_en="A creamy tomato-based paneer curry.",
        ingredients=[
            {"name": "paneer", "quantity": 200, "unit": "g"},
            {"name": "tomato", "quantity": 2, "unit": "medium"},
        ],
        instructions_en=[
            "Prepare onion-tomato masala.",
            "Blend until smooth.",
            "Add paneer and simmer with spices.",
        ],
        instructions_hi=[
            "प्याज़ और टमाटर को मसालों के साथ पकाकर मसाला तैयार करें।",
            "मसाले को ठंडा करके मिक्सर में पीसकर मुलायम पेस्ट बना लें।",
            "पनीर डालें और मसालों के साथ धीमी आँच पर पकाएँ।",
        ],
    ),

    dict(
        title_en="Masala Egg Curry",
        title_hi="मसाला अंडा करी",
        cuisine="Indian",
        region="North Indian",
        category="Main Course",
        diet="non_vegetarian",
        prep_minutes=10,
        cook_minutes=25,
        servings=2,
        calories_per_serving=290,
        description_en="Boiled eggs simmered in an aromatic onion-tomato gravy.",
        ingredients=[
            {"name": "eggs", "quantity": 4, "unit": "piece"},
            {"name": "tomato", "quantity": 2, "unit": "medium"},
        ],
        instructions_en=[
            "Boil and peel eggs.",
            "Cook onion, tomato and spices into a gravy.",
            "Add eggs and simmer for 8 minutes.",
        ],
        instructions_hi=[
            "अंडों को उबालकर उनका छिलका उतार लें।",
            "प्याज़, टमाटर और मसालों को पकाकर स्वादिष्ट ग्रेवी तैयार करें।",
            "उबले अंडे ग्रेवी में डालें और लगभग 8 मिनट तक धीमी आँच पर पकाएँ।",
        ],
    ),

    # SNACKS
    dict(
        title_en="Vegetable Pakora",
        title_hi="वेजिटेबल पकौड़ा",
        cuisine="Indian",
        region="North Indian",
        category="Snacks",
        diet="vegetarian",
        prep_minutes=15,
        cook_minutes=20,
        servings=4,
        calories_per_serving=220,
        description_en="Crispy mixed vegetable fritters coated in spiced gram flour.",
        ingredients=[
            {"name": "potato", "quantity": 1, "unit": "medium"},
            {"name": "onion", "quantity": 1, "unit": "medium"},
            {"name": "gram flour", "quantity": 150, "unit": "g"},
            {"name": "water", "quantity": 100, "unit": "ml"},
        ],
        instructions_en=[
            "Slice the vegetables into thin pieces.",
            "Mix gram flour with spices and water to make a thick batter.",
            "Coat the vegetables in the batter.",
            "Fry until golden and crispy. Serve hot.",
        ],
        instructions_hi=[
            "सब्ज़ियों को पतले टुकड़ों में काट लें।",
            "बेसन में मसाले और पानी मिलाकर गाढ़ा घोल तैयार करें।",
            "कटी हुई सब्ज़ियों को बेसन के घोल में अच्छी तरह लपेटें।",
            "गरम तेल में सुनहरा और कुरकुरा होने तक तलें। गरमागरम परोसें।",
        ],
    ),

    dict(
        title_en="Aloo Tikki",
        title_hi="आलू टिक्की",
        cuisine="Indian",
        region="North Indian",
        category="Snacks",
        diet="vegetarian",
        prep_minutes=20,
        cook_minutes=15,
        servings=4,
        calories_per_serving=180,
        description_en="Crispy spiced potato patties served with chutney.",
        ingredients=[
            {"name": "potato", "quantity": 4, "unit": "medium"},
            {"name": "breadcrumbs", "quantity": 50, "unit": "g"},
            {"name": "green chilli", "quantity": 1, "unit": "piece"},
            {"name": "coriander leaves", "quantity": 15, "unit": "g"},
        ],
        instructions_en=[
            "Boil, peel and mash the potatoes.",
            "Mix with breadcrumbs, chilli and coriander.",
            "Shape the mixture into small flat patties.",
            "Pan-fry until both sides are golden and crispy.",
        ],
        instructions_hi=[
            "आलू उबालें, छीलें और अच्छी तरह मैश कर लें।",
            "मैश किए हुए आलू में ब्रेडक्रम्ब्स, हरी मिर्च और धनिया मिलाएँ।",
            "मिश्रण से छोटी-छोटी चपटी टिक्कियाँ बनाएँ।",
            "तवे पर थोड़ा तेल डालकर दोनों तरफ से सुनहरा और कुरकुरा होने तक सेंकें।",
        ],
    ),

    # DESSERTS
    dict(
        title_en="Gulab Jamun",
        title_hi="गुलाब जामुन",
        cuisine="Indian",
        region="North Indian",
        category="Desserts",
        diet="vegetarian",
        prep_minutes=20,
        cook_minutes=25,
        servings=4,
        calories_per_serving=300,
        description_en="Soft milk-solid dumplings soaked in fragrant sugar syrup.",
        ingredients=[
            {"name": "milk powder", "quantity": 100, "unit": "g"},
            {"name": "all-purpose flour", "quantity": 30, "unit": "g"},
            {"name": "sugar", "quantity": 200, "unit": "g"},
            {"name": "water", "quantity": 200, "unit": "ml"},
        ],
        instructions_en=[
            "Prepare a soft dough using milk powder, flour and a little milk.",
            "Shape the dough into small smooth balls.",
            "Fry gently until golden brown.",
            "Prepare sugar syrup and soak the warm dumplings in it.",
        ],
        instructions_hi=[
            "मिल्क पाउडर, मैदा और थोड़ा दूध मिलाकर नरम आटा गूँध लें।",
            "आटे से छोटी-छोटी चिकनी गोलियाँ बनाएँ।",
            "गोलियों को धीमी आँच पर सुनहरा भूरा होने तक तलें।",
            "चीनी और पानी की चाशनी बनाएँ। गरम गुलाब जामुन को चाशनी में डालकर भिगो दें।",
        ],
    ),

    dict(
        title_en="Rice Kheer",
        title_hi="चावल की खीर",
        cuisine="Indian",
        region="North Indian",
        category="Desserts",
        diet="vegetarian",
        prep_minutes=10,
        cook_minutes=40,
        servings=4,
        calories_per_serving=260,
        description_en="Creamy Indian rice pudding slowly cooked with milk, sugar and cardamom.",
        ingredients=[
            {"name": "rice", "quantity": 75, "unit": "g"},
            {"name": "milk", "quantity": 1, "unit": "litre"},
            {"name": "sugar", "quantity": 80, "unit": "g"},
            {"name": "cardamom", "quantity": 2, "unit": "piece"},
        ],
        instructions_en=[
            "Wash and soak the rice for 15 minutes.",
            "Bring milk to a gentle boil.",
            "Add rice and simmer, stirring regularly.",
            "Add sugar and cardamom.",
            "Cook until creamy and serve warm or chilled.",
        ],
        instructions_hi=[
            "चावल को धोकर 15 मिनट के लिए पानी में भिगो दें।",
            "एक बर्तन में दूध डालकर धीमी आँच पर उबालें।",
            "दूध में चावल डालें और बीच-बीच में चलाते हुए पकाएँ।",
            "चीनी और इलायची डालकर अच्छी तरह मिलाएँ।",
            "खीर को गाढ़ा और मलाईदार होने तक पकाएँ। गरम या ठंडी परोसें।",
        ],
    ),
]


class Command(BaseCommand):
    help = "Create illustrative starter recipes."

    def handle(self, *args, **kwargs):
        for item in SAMPLES:
            Recipe.objects.update_or_create(
                title_en=item["title_en"],
                defaults={
                    **item,
                    "status": Recipe.Status.PUBLISHED,
                },
            )

        self.stdout.write(
            self.style.SUCCESS(
                f"Successfully seeded {len(SAMPLES)} sample recipes. "
                "English and Hindi instructions updated."
            )
        )
