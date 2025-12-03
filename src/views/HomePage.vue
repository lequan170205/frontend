<template>
  <div
    class="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-purple-50 p-6"
  >
    <div class="max-w-4xl mx-auto">
      <!-- Header -->
      <div class="mb-8">
        <h1 class="text-4xl font-bold text-gray-800 mb-2">
          Welcome back, <span class="text-indigo-600">{{ userName }}</span>
        </h1>
        <p class="text-gray-600">Build your vocabulary, one word at a time</p>
      </div>

      <!-- Add Word Card -->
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
              d="M12 4v16m8-8H4"
            />
          </svg>
          Add New Word
        </h2>

        <div class="grid grid-cols-1 md:grid-cols-3 gap-3">
          <input
            v-model="english"
            type="text"
            placeholder="English word"
            @keyup.enter="handleCreateWord"
            class="border border-gray-300 rounded-xl p-3 w-full focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition-all"
          />
          <input
            v-model="germany"
            type="text"
            placeholder="Germany word"
            @keyup.enter="handleCreateWord"
            class="border border-gray-300 rounded-xl p-3 w-full focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition-all"
          />
          <button
            @click="handleCreateWord"
            class="bg-gradient-to-r from-indigo-600 to-purple-600 text-white px-6 py-3 rounded-xl font-medium hover:from-indigo-700 hover:to-purple-700 transition-all transform hover:scale-105 active:scale-95 shadow-md hover:shadow-lg"
          >
            Add Word
          </button>
        </div>
      </div>

      <!-- Words List -->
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
                d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"
              />
            </svg>
            Dictionary
          </h2>
          <span
            class="text-sm text-gray-500 bg-gray-100 px-3 py-1 rounded-full"
          >
            {{ filteredWords.length }}
            {{ filteredWords.length === 1 ? "word" : "words" }}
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
            placeholder="Search words..."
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

        <div v-if="words.length === 0" class="text-center py-12">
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
              d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"
            />
          </svg>
          <p class="text-gray-500 text-lg">Dictionary is empty</p>
          <p class="text-gray-400 text-sm mt-1">
            Add your first word to get started
          </p>
        </div>

        <div v-else-if="filteredWords.length === 0" class="text-center py-12">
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
          <p class="text-gray-500 text-lg">No words found</p>
          <p class="text-gray-400 text-sm mt-1">Try a different search term</p>
        </div>

        <div v-else class="space-y-3">
          <div
            v-for="item in filteredWords"
            :key="item._id ?? item.english"
            class="group flex justify-between items-center p-4 rounded-xl border border-gray-200 hover:border-indigo-300 hover:bg-indigo-50 transition-all duration-200"
          >
            <!-- Editing Mode -->
            <div
              v-if="editingId === item._id"
              class="flex-1 flex gap-3 items-center"
            >
              <div class="flex-1">
                <input
                  v-model="editEnglish"
                  type="text"
                  class="border border-gray-300 rounded-lg p-2 w-full focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none"
                  placeholder="English"
                />
              </div>
              <span class="text-gray-400">—</span>
              <div class="flex-1">
                <input
                  v-model="editGermany"
                  type="text"
                  class="border border-gray-300 rounded-lg p-2 w-full focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none"
                  placeholder="Germany"
                />
              </div>
            </div>

            <!-- Display Mode -->
            <div v-else class="flex-1 flex items-center gap-6">
              <div class="flex-1">
                <span class="text-xs text-blue-600 font-medium block mb-1"
                  >English</span
                >
                <span class="text-lg text-gray-800 font-medium">{{
                  item.english
                }}</span>
              </div>
              <div class="hidden sm:block text-gray-300">
                <svg
                  class="w-6 h-6"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="2"
                    d="M13 7l5 5m0 0l-5 5m5-5H6"
                  />
                </svg>
              </div>
              <div class="flex-1">
                <span class="text-xs text-purple-600 font-medium block mb-1"
                  >Germany</span
                >
                <span class="text-lg text-gray-600 font-medium">{{
                  item.germany
                }}</span>
              </div>
            </div>

            <!-- Action Buttons -->
            <div class="flex gap-2 ml-6">
              <template v-if="editingId === item._id">
                <button
                  @click="handleSaveEdit(item._id)"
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
                  @click="handleEditWord(item)"
                  class="bg-amber-500 hover:bg-amber-600 text-white px-4 py-2 rounded-lg transition-all transform hover:scale-105 active:scale-95 shadow-sm opacity-0 group-hover:opacity-100"
                >
                  Edit
                </button>
                <button
                  @click="handleDeleteWord(item._id)"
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
import { createWord, deleteWord, getAllWords, updateWord } from "@/api/vocab";
import { useAuthStore } from "@/stores/auth";
import { useToastStore } from "@/stores/toast";
import { computed, onMounted, ref } from "vue";

const auth = useAuthStore();
const toast = useToastStore();
const userName = computed(() => auth.user?.username);

const words = ref([]);
const english = ref("");
const germany = ref("");
const searchQuery = ref("");

const editingId = ref(null);
const editEnglish = ref("");
const editGermany = ref("");

const filteredWords = computed(() => {
  if (!searchQuery.value) return words.value;

  const query = searchQuery.value.toLowerCase().trim();
  return words.value.filter(
    (word) =>
      word.english.toLowerCase().includes(query) ||
      word.germany.toLowerCase().includes(query)
  );
});

async function loadWords() {
  try {
    toast.showLoading();
    const res = await getAllWords();

    if (window.structuredClone) {
      words.value = structuredClone(res.data);
    } else {
      words.value = JSON.parse(JSON.stringify(res.data));
    }
  } catch (error) {
    toast.showToast("Failed to load words", "error");
  } finally {
    toast.hideLoading();
  }
}

async function handleCreateWord() {
  if (!english.value.trim() || !germany.value.trim()) {
    toast.showToast("Please fill in both fields", "error");
    return;
  }

  try {
    toast.showLoading();
    await createWord({ english: english.value, germany: germany.value });
    english.value = "";
    germany.value = "";
    await loadWords();
    toast.showToast("Word added successfully", "success");
  } catch (error) {
    toast.showToast("Failed to add word", "error");
  } finally {
    toast.hideLoading();
  }
}

async function handleDeleteWord(id) {
  if (!confirm("Are you sure you want to delete this word?")) return;

  try {
    toast.showLoading();
    await deleteWord(id);
    await loadWords();
    toast.showToast("Word deleted successfully", "success");
  } catch (error) {
    toast.showToast("Failed to delete word", "error");
  } finally {
    toast.hideLoading();
  }
}

function handleEditWord(item) {
  editingId.value = item._id;
  editEnglish.value = item.english;
  editGermany.value = item.germany;
}

function handleCancelEdit() {
  editingId.value = null;
  editEnglish.value = "";
  editGermany.value = "";
}

async function handleSaveEdit(id) {
  if (!editEnglish.value.trim() || !editGermany.value.trim()) {
    toast.showToast("Please fill in both fields", "error");
    return;
  }

  try {
    toast.showLoading();
    await updateWord(id, {
      english: editEnglish.value,
      germany: editGermany.value,
    });
    await loadWords();
    handleCancelEdit();
    toast.showToast("Word updated successfully", "success");
  } catch (error) {
    toast.showToast("Failed to update word", "error");
  } finally {
    toast.hideLoading();
  }
}

onMounted(() => loadWords());
</script>
