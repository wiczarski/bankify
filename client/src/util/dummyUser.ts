export type Formula = {
  male: string;
  female: string;
};

export type Subgroup = {
  title: string;
  formulas: Formula[];
};

export type Group = {
  title: string;
  subgroups: Subgroup[];
};

export type DummyUser = {
  name: string;
  password: string;
  genderMale: boolean;
  groups: Group[];
};

export const dummyUser: DummyUser = {
  name: "Lolla",
  password: "AlicePass123",
  genderMale: false,
  groups: [
    {
      title: "Group 1",
      subgroups: [
        {
          title: "Messages 1",
          formulas: [
            {male: "Male formula 1", female: "Female formula 1"},
            {male: "Male formula 2", female: "Female formula 2"},
          ],
        },
        {
          title: "Messages 2",
          formulas: [
            {male: "Male formula 1", female: "Female formula 1"},
            {male: "Male formula 2", female: "Female formula 2"},
          ],
        },
      ],
    },
    {
      title: "Group 2",
      subgroups: [
        {
          title: "Messages 1",
          formulas: [
            {male: "Male formula 1", female: "Female formula 1"},
            {male: "Male formula 2", female: "Female formula 2"},
          ],
        },
        {
          title: "Messages 2",
          formulas: [
            {male: "Male formula 1", female: "Female formula 1"},
            {male: "Male formula 2", female: "Female formula 2"},
          ],
        },
      ],
    },
  ],
};

export default dummyUser;
