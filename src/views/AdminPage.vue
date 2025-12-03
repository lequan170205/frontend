<template>
  <div
    class="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-purple-50 p-6"
  >
    <div class="max-w-6xl mx-auto">
      <!-- Header -->
      <div class="mb-8">
        <h1 class="text-4xl font-bold text-gray-800 mb-2">
          <span class="text-indigo-600">Admin Panel</span>
        </h1>
        <p class="text-gray-600">Manage users and their permissions</p>
      </div>

      <!-- Add User Card -->
      <div
        class="bg-white rounded-2xl shadow-lg p-6 mb-8 border border-gray-100"
      >
        <h2
          class="text-xl font-semibold text-gray-800 mb-4 flex items-center gap-2"
        >
          <svg
            class="w-6 h-6 text-indigo-600"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2"
              d="M18 9v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM3 20a6 6 0 0112 0v1H3v-1z"
            />
          </svg>
          Add New User
        </h2>

        <div class="grid grid-cols-1 md:grid-cols-4 gap-3">
          <input
            v-model="newUser.username"
            type="text"
            placeholder="Username"
            @keyup.enter="handleCreateUser"
            class="border border-gray-300 rounded-xl p-3 w-full focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition-all"
          />
          <input
            v-model="newUser.email"
            type="email"
            placeholder="Email (optional)"
            @keyup.enter="handleCreateUser"
            class="border border-gray-300 rounded-xl p-3 w-full focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition-all"
          />
          <input
            v-model="newUser.password"
            type="password"
            placeholder="Password"
            @keyup.enter="handleCreateUser"
            class="border border-gray-300 rounded-xl p-3 w-full focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition-all"
          />
          <select
            v-model="newUser.role"
            class="border border-gray-300 rounded-xl p-3 w-full focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition-all bg-white"
          >
            <option value="user">User</option>
            <option value="admin">Admin</option>
          </select>
        </div>

        <button
          @click="handleCreateUser"
          class="mt-3 w-full md:w-auto bg-gradient-to-r from-indigo-600 to-purple-600 text-white px-6 py-3 rounded-xl font-medium hover:from-indigo-700 hover:to-purple-700 transition-all transform hover:scale-105 active:scale-95 shadow-md hover:shadow-lg"
        >
          Add User
        </button>
      </div>

      <!-- Users List -->
      <div class="bg-white rounded-2xl shadow-lg p-6 border border-gray-100">
        <div class="flex items-center justify-between mb-6">
          <h2
            class="text-xl font-semibold text-gray-800 flex items-center gap-2"
          >
            <svg
              class="w-6 h-6 text-indigo-600"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2"
                d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z"
              />
            </svg>
            Users Management
          </h2>
          <span
            class="text-sm text-gray-500 bg-gray-100 px-3 py-1 rounded-full"
          >
            {{ filteredUsers.length }}
            {{ filteredUsers.length === 1 ? "user" : "users" }}
          </span>
        </div>

        <!-- Search Box -->
        <div class="mb-4 relative">
          <svg
            class="w-5 h-5 text-gray-400 absolute left-3 top-1/2 transform -translate-y-1/2"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2"
              d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
            />
          </svg>
          <input
            v-model="searchQuery"
            type="text"
            placeholder="Search users by username or email..."
            class="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition-all"
          />
          <button
            v-if="searchQuery"
            @click="searchQuery = ''"
            class="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
          >
            <svg
              class="w-5 h-5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2"
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          </button>
        </div>

        <div v-if="users.length === 0" class="text-center py-12">
          <svg
            class="w-16 h-16 text-gray-300 mx-auto mb-4"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2"
              d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z"
            />
          </svg>
          <p class="text-gray-500 text-lg">No users found</p>
          <p class="text-gray-400 text-sm mt-1">
            Add your first user to get started
          </p>
        </div>

        <div v-else-if="filteredUsers.length === 0" class="text-center py-12">
          <svg
            class="w-16 h-16 text-gray-300 mx-auto mb-4"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2"
              d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
            />
          </svg>
          <p class="text-gray-500 text-lg">No users found</p>
          <p class="text-gray-400 text-sm mt-1">Try a different search term</p>
        </div>

        <div v-else class="space-y-3">
          <div
            v-for="user in filteredUsers"
            :key="user._id"
            class="group flex justify-between items-center p-4 rounded-xl border border-gray-200 hover:border-indigo-300 hover:bg-indigo-50 transition-all duration-200"
          >
            <!-- Editing Mode -->
            <div
              v-if="editingId === user._id"
              class="flex-1 grid grid-cols-1 md:grid-cols-4 gap-3"
            >
              <input
                v-model="editUser.username"
                type="text"
                class="border border-gray-300 rounded-lg p-2 w-full focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none"
                placeholder="Username"
              />
              <input
                v-model="editUser.email"
                type="email"
                class="border border-gray-300 rounded-lg p-2 w-full focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none"
                placeholder="Email (optional)"
              />
              <input
                v-model="editUser.password"
                type="password"
                class="border border-gray-300 rounded-lg p-2 w-full focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none"
                placeholder="New Password (optional)"
              />
              <select
                v-model="editUser.role"
                class="border border-gray-300 rounded-lg p-2 w-full focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none bg-white"
              >
                <option value="user">User</option>
                <option value="admin">Admin</option>
              </select>
            </div>

            <!-- Display Mode -->
            <div v-else class="flex-1 grid grid-cols-1 md:grid-cols-4 gap-4">
              <div>
                <span class="text-xs text-blue-600 font-medium block mb-1"
                  >Username</span
                >
                <span class="text-lg text-gray-800 font-medium">{{
                  user.username
                }}</span>
              </div>
              <div>
                <span class="text-xs text-purple-600 font-medium block mb-1"
                  >Email</span
                >
                <span class="text-sm text-gray-600">{{
                  user.email || "N/A"
                }}</span>
              </div>
              <div>
                <span class="text-xs text-green-600 font-medium block mb-1"
                  >Role</span
                >
                <span
                  :class="[
                    'inline-block px-3 py-1 rounded-full text-xs font-semibold',
                    user.role === 'admin'
                      ? 'bg-red-100 text-red-700'
                      : 'bg-blue-100 text-blue-700',
                  ]"
                  >{{ user.role.toUpperCase() }}</span
                >
              </div>
              <div>
                <span class="text-xs text-gray-500 font-medium block mb-1"
                  >User ID</span
                >
                <span class="text-xs text-gray-400 font-mono">{{
                  user._id
                }}</span>
              </div>
            </div>

            <!-- Action Buttons -->
            <div class="flex gap-2 ml-6">
              <template v-if="editingId === user._id">
                <button
                  @click="handleSaveEdit(user._id)"
                  class="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-lg transition-all transform hover:scale-105 active:scale-95 shadow-sm"
                >
                  Save
                </button>
                <button
                  @click="handleCancelEdit"
                  class="bg-gray-400 hover:bg-gray-500 text-white px-4 py-2 rounded-lg transition-all transform hover:scale-105 active:scale-95 shadow-sm"
                >
                  Cancel
                </button>
              </template>
              <template v-else>
                <button
                  @click="handleEditUser(user)"
                  class="bg-amber-500 hover:bg-amber-600 text-white px-4 py-2 rounded-lg transition-all transform hover:scale-105 active:scale-95 shadow-sm opacity-0 group-hover:opacity-100"
                >
                  Edit
                </button>
                <button
                  @click="handleDeleteUser(user._id)"
                  class="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg transition-all transform hover:scale-105 active:scale-95 shadow-sm opacity-0 group-hover:opacity-100"
                >
                  Delete
                </button>
              </template>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Loading Overlay -->
    <div
      v-if="toast.loading"
      class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50"
    >
      <div class="bg-white rounded-2xl p-6 shadow-2xl">
        <div
          class="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600 mx-auto"
        ></div>
        <p class="text-gray-700 mt-4 font-medium">Loading...</p>
      </div>
    </div>
  </div>
</template>

<script setup>
import { createUser, deleteUser, getAllUsers, updateUser } from "@/api/user";
import { useAuthStore } from "@/stores/auth";
import { useToastStore } from "@/stores/toast";
import { computed, onMounted, ref } from "vue";
import { useRouter } from "vue-router";

const toast = useToastStore();
const auth = useAuthStore();
const router = useRouter();

const users = ref([]);
const searchQuery = ref("");

const newUser = ref({ username: "", email: "", password: "", role: "user" });
const editingId = ref(null);
const editUser = ref({ username: "", email: "", password: "", role: "user" });

const filteredUsers = computed(() => {
  if (!searchQuery.value) return users.value;
  const query = searchQuery.value.toLowerCase().trim();
  return users.value.filter(
    (user) =>
      user.username.toLowerCase().includes(query) ||
      (user.email && user.email.toLowerCase().includes(query))
  );
});

async function loadUsers() {
  try {
    toast.showLoading();
    const res = await getAllUsers();
    users.value = structuredClone(res.data);
  } catch (error) {
    toast.showToast("Failed to load users", "error");
  } finally {
    toast.hideLoading();
  }
}

async function handleCreateUser() {
  if (
    !newUser.value.username.trim() ||
    !newUser.value.password.trim() ||
    !newUser.value.email.trim()
  ) {
    toast.showToast("Username, email, and password are required", "error");
    return;
  }
  try {
    toast.showLoading();
    await createUser({ ...newUser.value });
    newUser.value = { username: "", email: "", password: "", role: "user" };
    await loadUsers();
    toast.showToast("User created successfully", "success");
  } catch (error) {
    toast.showToast(
      error.response?.data?.error || "Failed to create user",
      "error"
    );
  } finally {
    toast.hideLoading();
  }
}

async function handleDeleteUser(id) {
  if (!confirm("Are you sure you want to delete this user?")) return;
  try {
    toast.showLoading();
    await deleteUser(id);
    await loadUsers();
    toast.showToast("User deleted successfully", "success");

    // Nếu xóa chính mình → logout và redirect
    if (id === auth.user._id) {
      await auth.logout();
      router.push({ name: "login" });
    }
  } catch (error) {
    toast.showToast("Failed to delete user", "error");
  } finally {
    toast.hideLoading();
  }
}

function handleEditUser(user) {
  editingId.value = user._id;
  editUser.value = {
    username: user.username,
    email: user.email || "",
    password: "",
    role: user.role,
  };
}

function handleCancelEdit() {
  editingId.value = null;
  editUser.value = { username: "", email: "", password: "", role: "user" };
}

async function handleSaveEdit(id) {
  if (!editUser.value.username.trim()) {
    toast.showToast("Username is required", "error");
    return;
  }

  try {
    toast.showLoading();

    // Chuẩn bị dữ liệu update
    const updateData = {
      username: editUser.value.username,
      role: editUser.value.role,
    };
    if (editUser.value.email) updateData.email = editUser.value.email;
    if (editUser.value.password.trim())
      updateData.password = editUser.value.password;

    // Gọi API update
    await updateUser(id, updateData);

    // Reload danh sách user
    await loadUsers();
    handleCancelEdit();
    toast.showToast("User updated successfully", "success");

    // Nếu chỉnh chính mình
    if (id === auth.user._id) {
      auth.updateUser({ ...updateData });

      // Nếu mất quyền admin, redirect về home
      if (auth.user.role !== "admin") {
        router.push({ name: "home" });
      }
    }
  } catch (error) {
    toast.showToast(
      error.response?.data?.error || "Failed to update user",
      "error"
    );
  } finally {
    toast.hideLoading();
  }
}

onMounted(loadUsers);
</script>
