export const config = {
  "id": "rare",
  "name": "RareXcelerate",
  "accent": "#f49dc6",
  "description": " A concept tracker for research milestones and patient navigation resources.",
  "listTitle": "Research milestones",
  "action": "Add milestone",
  "titleField": "name",
  "fields": [
    {
      "key": "name",
      "label": "Milestone"
    },
    {
      "key": "area",
      "label": "Area",
      "options": [
        "Research",
        "Regulatory",
        "Navigation",
        "Evidence"
      ]
    },
    {
      "key": "status",
      "label": "Status",
      "options": [
        "Planned",
        "In review",
        "Complete"
      ]
    }
  ],
  "seed": [
    {
      "name": "Evidence review",
      "area": "Evidence",
      "status": "In review"
    },
    {
      "name": "Resource directory",
      "area": "Navigation",
      "status": "Planned"
    }
  ],
  "metrics": [
    {
      "label": "Milestones"
    },
    {
      "label": "In review",
      "match": [
        "status",
        "In review"
      ]
    },
    {
      "label": "Complete",
      "match": [
        "status",
        "Complete"
      ]
    }
  ],
  "advance": [
    "status",
    [
      "Planned",
      "In review",
      "Complete"
    ]
  ],
  "disclaimer": "Research planning concept; not medical advice"
};
