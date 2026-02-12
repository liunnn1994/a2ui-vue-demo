<template>
  <div class="app-container">
    <h1>A2UI MVP Demo</h1>

    <div class="controls">
      <button class="fetch-btn" @click="fetchUI">模拟后台返回 A2UI JSON</button>
    </div>

    <hr />

    <div class="renderer-surface" v-if="uiComponents.length">
      <h2>Rendered UI (Based on JSON)</h2>

      <!-- 
        Use A2UI Root renderer.
        We pass the component list as 'childComponents' property.
        enableCustomElements MUST be true for our custom components to render.
      -->
      <a2ui-root
        :childComponents.prop="uiComponents"
        :enableCustomElements.prop="true"
        @a2-click="handleEvent('root', 'click', $event)"
        @a2-change="handleEvent('root', 'change', $event)"
      ></a2ui-root>
      <h3>JSON Payload:</h3>
      <pre>{{ JSON.stringify(uiComponents, null, 2) }}</pre>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from "vue";
import { registerMyComponents } from "./a2ui-init.js";

// Register components on load
registerMyComponents();

const uiComponents = ref([]);

// 模拟 A2UI 规范的 JSON 数据
const fetchUI = () => {
  // A2UI JSON 通常包含组件类型、ID、属性等信息
  // 这里我们模拟一个简单的列表 response
  const response = [
    {
      id: "card-main",
      type: "MyCard",
      properties: {
        title: "User Information",
        items: [
          {
            id: "input-01",
            type: "MyInput",
            properties: {
              label: "User Name",
              placeholder: "Enter your name...",
              value: "",
            },
          },
          {
            id: "input-02",
            type: "MyInput",
            properties: {
              label: "Email Address",
              placeholder: "Enter your email...",
              value: "",
            },
          },
        ],
      },
    },
    {
      id: "card-actions",
      type: "MyCard",
      properties: {
        title: "Actions",
        items: [
          {
            id: "btn-submit",
            type: "MyButton",
            properties: {
              label: "Submit Data",
              disabled: false,
            },
          },
          {
            id: "btn-cancel",
            type: "MyButton",
            properties: {
              label: "Cancel",
              disabled: true,
            },
          },
        ],
      },
    },
  ];

  uiComponents.value = response;
};

const handleEvent = (scope, eventType, event) => {
  const componentId = event.target.id || "unknown";
  console.log(
    `Event from ${componentId} (scope: ${scope}, type: ${eventType}):`,
    event.detail,
  );
  // alert(`Event received from component ${componentId}: ${JSON.stringify(event.detail)}`);
};
</script>

<style>
.app-container {
  max-width: 800px;
  margin: 0 auto;
  padding: 20px;
  font-family: sans-serif;
}

.controls {
  margin-bottom: 20px;
}

.fetch-btn {
  background-color: #4caf50;
  color: white;
  padding: 10px 15px;
  border: none;
  font-size: 16px;
  cursor: pointer;
  border-radius: 4px;
}

.renderer-surface {
  border: 1px solid #ddd;
  padding: 20px;
  border-radius: 8px;
  background-color: #f9f9f9;
}

.component-wrapper {
  margin-bottom: 15px;
}

.json-preview {
  margin-top: 30px;
  background: #333;
  color: #fff;
  padding: 15px;
  border-radius: 4px;
  overflow: auto;
}
</style>
