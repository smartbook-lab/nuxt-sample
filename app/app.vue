<script setup>
const me = ref(null),
  payment = ref(null),
  error = ref(''),
  busy = ref(false);
onMounted(async () => {
  try {
    me.value = await $fetch('/api/me');
  } catch {}
});
async function run(fn) {
  busy.value = true;
  error.value = '';
  try {
    await fn();
  } catch (e) {
    error.value = e.data?.error || 'Request failed';
  } finally {
    busy.value = false;
  }
}
async function checkout() {
  payment.value = await $fetch('/api/checkout', {
    method: 'POST',
    headers: { 'x-csrf-token': me.value.csrf_token },
    body: {},
  });
}
async function logout() {
  await $fetch('/api/logout', {
    method: 'POST',
    headers: { 'x-csrf-token': me.value.csrf_token },
    body: {},
  });
  me.value = null;
  payment.value = null;
}
</script>
<template>
  <main>
    <p>SMARTBOOK NUXT SAMPLE</p>
    <h1>Smartbook identity. SmarteePay checkout.</h1>
    <p v-if="error" role="alert">{{ error }}</p>
    <template v-if="me"
      ><p>{{ me.user.name || me.user.sub }} · {{ me.mode.toUpperCase() }}</p>
      <button :disabled="busy" @click="run(checkout)">
        Pay LKR 10.00 with SmarteePay</button
      ><button :disabled="busy" @click="run(logout)">Sign out</button></template
    ><a v-else href="/login">Login with Smartbook</a
    ><template v-if="payment"
      ><p>{{ payment.status }}</p>
      <p v-if="payment?.qr_data_url">{{ payment.mock ? 'Open Smartbook → Settings → Developer → Sandbox Pay. Review and approve with mock funds.' : 'Open Smartbook → left drawer → SmarteePay → Scan SmartARC code, then review and approve.' }}</p>
      <img
        v-if="
          payment.qr_data_url &&
          /^data:image\/png;base64,[A-Za-z0-9+/=]+$/.test(payment.qr_data_url)
        "
        width="280"
        :src="payment.qr_data_url"
        alt="Approve checkout in Smartbook"
      /><button
        :disabled="busy"
        @click="
          run(
            async () =>
              (payment = await $fetch('/api/payments/' + payment.payment_id))
          )
        "
      >
        Refresh status
      </button>
      <pre>{{ JSON.stringify(payment, null, 2) }}</pre>
    </template>
  </main>
</template>
