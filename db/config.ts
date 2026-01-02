import { defineDb, column, defineTable, NOW } from "astro:db";

// --- Tables --- //

const Users = defineTable({
  columns: {
    id: column.text({ primaryKey: true }),
    email: column.text({ unique: true }),
    name: column.text({ optional: true }),
    passwordHash: column.text(),
    isActive: column.boolean({ default: false }),
    activationToken: column.text({ optional: true }),
    resetToken: column.text({ optional: true }),
    resetTokenExpiry: column.date({ optional: true }),
    createdAt: column.date({ default: NOW }),
    updatedAt: column.date({
      default: NOW,
      onUpdate: NOW, // New feature
    }),
  },
});

const Projects = defineTable({
  columns: {
    id: column.text({ primaryKey: true }),
    name: column.text(),
    description: column.text({ optional: true }),
    ownerId: column.text({ references: () => Users.columns.id }), // project owner
    createdAt: column.date({ default: NOW }),
    updatedAt: column.date({
      default: NOW,
      onUpdate: NOW, // New feature
    }),
  },
});

const Journeys = defineTable({
  columns: {
    id: column.text({ primaryKey: true }),
    name: column.text(),
    theme: column.text({ optional: true }),
    projectId: column.text({
      references: () => Projects.columns.id,
      optional: true,
    }), // link journeys to projects
    createdAt: column.date({ default: NOW }),
  },
});

const Categories = defineTable({
  columns: {
    id: column.text({ primaryKey: true }),
    name: column.text(),
    projectId: column.text({
      references: () => Projects.columns.id,
      optional: true,
    }), // categories scoped to projects
    createdAt: column.date({ default: NOW }),
  },
});

const Tasks = defineTable({
  columns: {
    id: column.text({ primaryKey: true }),
    title: column.text(),
    description: column.text({ optional: true }),
    status: column.text({ default: "pending" }),
    userId: column.text({ references: () => Users.columns.id }),
    projectId: column.text({
      references: () => Projects.columns.id,
      optional: true,
    }),
    categoryId: column.text({
      references: () => Categories.columns.id,
      optional: true,
    }),
    journeyId: column.text({
      references: () => Journeys.columns.id,
      optional: true,
    }),
    createdAt: column.date({ default: NOW }),
    updatedAt: column.date({
      default: NOW,
      onUpdate: NOW, // New feature
    }),
  },
});

const Rewards = defineTable({
  columns: {
    id: column.text({ primaryKey: true }),
    userId: column.text({ references: () => Users.columns.id }),
    stars: column.number({ default: 0 }),
    lanterns: column.number({ default: 0 }),
    streakCount: column.number({ default: 0 }),
    lastEarnedAt: column.date({ optional: true }),
  },
});

// --- Config --- //

export default defineDb({
  tables: {
    Users,
    Projects,
    Journeys,
    Categories,
    Tasks,
    Rewards,
  },
});
