<template>
  <div v-if="!guestFound" class="rsvp-widget">
    <div class="card">
      <h3>Find your invitation</h3>
      <h4 v-if="showInvitationNotFoundError">Sorry, we could not find your invitation. </h4>
      <form @submit.prevent="authUser">
        <!-- <label>First & Last Name</label>
        <input v-model="guest.fullName" type="text" required > -->
        <label>Code <small>(as written on your invitation)</small></label>
        <input v-model.trim="guest.rsvpCode" type="text" placeholder="e.g. SMITH274" required>
        <button>Continue</button>
      </form>
    </div>
 </div>

 <div v-else>
  <div class="card">
    <h3>Please kindly finalize your RSVP by January 15th, 2026</h3>
    <form @submit.prevent="submitRsvp">
      <label>Email</label>
      <input v-model="guest.email" type="email" required>
      
      <label>Attending:</label>
      <div class="radio-group">
        <label class="radio-label">
          <input v-model="guest.isAttending" type="radio" :value="true" name="attending">
          <span>Yes</span>
        </label>
        <label class="radio-label">
          <input v-model="guest.isAttending" type="radio" :value="false" name="attending">
          <span>No</span>
        </label>
      </div>

      <div v-if="guest.isAttending">
        <template v-if="guest.reservedSeats > 1">
          <label>We have reserved {{ guest.reservedSeats }} seat(s) in your honor<br/>Name of Plus One</label>
          <input v-model="guest.plusOneName" type="text">
        </template>

        <!-- <label>Song Suggestions</label>
        <textarea v-model="guest.songSuggestion" rows="3" placeholder="Suggest a song for the reception..."></textarea> -->
      </div>

      <button type="submit">Submit RSVP</button>
    </form>
  </div>
 </div>
</template>

<script>
import { api } from '@/api.js'
import { mapState, mapGetters, mapActions, mapMutations } from 'vuex';
export default {
  data() {
    return {
      guestId: -1,
      guest:{
        fullName: '',
        rsvpCode: '',
        email: '',
        isAttending: false,
        plusOneName: '',
        reservedSeats: false,
      },
      showInvitationNotFoundError: false,
      guestFound: false,
    }
  },
  computed:{
    getGuestDocumentId(){
      return this.guestId;
    }
  },
  methods: {
    ...mapMutations([
      'updateUserContext'
    ]),
    async authUser(){
      debugger
        try {
          let guest =  await api.getGuestByRsvpCode(this.guest.rsvpCode);//await api.getGuestByRsvpCode(this.guest.rsvpCode)
          if(!guest){
            this.showInvitationNotFoundError  = true;
            return;
          }
      debugger
          if(guest.info.rsvpCode == this.guest.rsvpCode){
            debugger
            this.guestFound = true;
            this.guestId = guest.id
            if(guest.isWeddingParty){
              localStorage.setItem("isSilva2026WeddingParty", true);
              this.updateUserContext(guest.isWeddingParty);
            }

            let guestInfo = guest.info;
            this.guest.fullName = guestInfo.fullName ?guestInfo.fullName : '';
            this.guest.email = guestInfo.email ?guestInfo.email : '';
            this.guest.isAttending = guestInfo.isAttending ? true : false;
            this.guest.plusOneName = guestInfo.plusOneName ?guestInfo.plusOneName : '';
            this.guest.reservedSeats = guestInfo.reservedSeats ?guestInfo.reservedSeats : 1;
          }
        } catch (error) {
          debugger;
          console.error('Error fetching users:', error)
        }
    },
    async submitRsvp(){
      try{
        await api.updateGuest(this.getGuestDocumentId, this.guest)
      } catch (error) {
        console.error('Error updating rsvp: ', error)
      }

    }
  },
  async mounted() {  
  },
  async created(){
   
  }
}
</script>

<style scoped>
.rsvp-widget { 
  margin: 0 auto; 
  font-family: system-ui, -apple-system, Segoe UI, Roboto, sans-serif; 
  padding: 1rem; /* ensures spacing on mobile edges */
}

.card { 
  border: 1px solid #e5e7eb; 
  border-radius: 12px; 
  padding: 16px; 
  box-shadow: 0 2px 8px rgba(0,0,0,0.05); 
  max-width: 500px;   /* prevents it from being too wide on desktop */
  width: 100%;        /* ensures it shrinks on mobile */
  margin: 0 auto;     /* centers the card */
  box-sizing: border-box;
}

label { 
  display:block; 
  margin-top:12px; 
  font-weight:600; 
}

input, select, textarea { 
  width:100%; 
  padding:10px; 
  border:1px solid #d1d5db; 
  border-radius:10px; 
  margin-top:6px; 
  box-sizing: border-box; 
}

button { 
  margin-top:16px; 
  padding:10px 14px; 
  border-radius:12px; 
  border:0; 
  background:#111827; 
  color:#fff; 
  cursor:pointer; 
  width: 100%; 
}

.error { 
  color:#b91c1c; 
  margin-top:8px; 
}

.debug { 
  margin-top:12px; 
  padding:8px; 
  background:#f3f4f6; 
  border-radius:6px; 
  font-size:12px; 
}

.radio-group { 
  display: flex; 
  gap: 16px; 
  margin-top: 8px; 
  flex-wrap: wrap;
}

.radio-label { 
  display: flex; 
  align-items: center; 
  font-weight: 400; 
  margin-top: 0;
  cursor: pointer;
}

.radio-label input[type="radio"] { 
  width: auto; 
  margin-right: 8px; 
  margin-top: 0;
}

textarea {
  resize: vertical;
  min-height: 60px;
}
</style>