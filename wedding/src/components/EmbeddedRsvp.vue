<template>
  <!-- Initial form shown - enter RSVP code -->
  <div v-if="!guestFound" class="rsvp-widget">
    <div class="card">
      <h4 style="text-align: left;">Please finalize your RSVP by February 7th, 2026.</h4>
      <h4 style="text-align: left;">We respectfully request an adults-only celebration, with the exception of nursing babies.</h4>
      <h4 v-if="showInvitationNotFoundError" style="color:darkred">Sorry, we could not find your invitation.</h4>
      <template @submit.prevent="authUser">
          
          <span style="display:grid;grid-template-columns: 1fr auto;align-items: center;">
            <label>Code</label>
            <input v-model.trim="guest.rsvpCode" type="text" placeholder="e.g. SMITH274" required style="margin-left:2%">
          </span>
        
          <span style="display:flex;justify-content: center;">
            <button @click="authUser">Find your invite!</button>
          </span>
      </template>
    </div>
  </div>

  <!-- guest found -->
  <div v-else style="text-align: left;" class="rsvp-widget">
    <!-- Error during submission-->
    <template class="submission-summary-error" v-if="showSubmissionError">
      <p>Something went wrong during your submission. Refresh the page and try again. If the issue persists, contact us at thesilvas2026@gmail.com</p>
    </template>
    <!-- summary RSVP page-->
    <template v-else-if="showSubmissionSummary && guest.hasMadeFirstSubmission">
      <h1 style="text-align:center">Found Your Invitation!</h1>
      <h4 style="text-align:left" class="submission-summary-message">{{ guest.isAttending ? "Please keep a look out for any email updates. We can't wait to celebrate with you!" : "Life happens! If plans change, please finalize your RSVP by February 7th, 2026. We would love to celebrate with you!" }}</h4>
      <span class="submission-summary-details" style="display:flex;flex-direction: column;justify-self:center">
        <span><b>Email: </b>{{ guest.email }}</span>
        <span><b>Attending: </b>{{ guest.isAttending ? "Yes" : "No" }}</span>
        <span><b>Total reserved seats: </b>{{ totalRequestedSeats }}</span>
        <!-- <span v-if="guest.isAttending && guest.reservedSeats > 1"><b>Additional guests: </b>{{ guest.attendingPlusOneCount > 0 ? guest.attendingPlusOneCount : "0" }}</span> -->
      </span>
      <h4 style="text-align: left;">We respectfully request an adults-only celebration, with the exception of nursing babies.</h4>
      <span>
        
      </span><button style="display:flex; justify-content: center;" @click="showSubmissionSummary = !showSubmissionSummary">Change My Answer</button>
    </template>
    <!-- form input -->
    <template v-else>
      <!-- <h4 style="margin-top: 0%; text-align: left;"></h4> -->
      <div class="card">
        <template>
          <span class="submission-details" style="display:grid;grid-template-columns: auto 1fr;align-items: center;">
            <label>Email</label>
            <input v-model="guest.email" type="email" required placeholder="e.g. SMITH274" style="margin-left:2%">
            
            <label>Attending</label>
            <div class="radio-group">
              <label class="radio-label">
                <input v-model="guest.isAttending" type="radio" :value="true" name="attending" required/>
                Yes
              </label>
              <label class="radio-label">
                <input v-model="guest.isAttending" type="radio" :value="false" name="attending"/>
                No
              </label>
            </div>
          </span>
          
          <div v-if="guest.isAttending">
            <template v-if="guest.reservedSeats > 1">
              <span style="display:grid;grid-template-columns: auto auto auto;align-items: center;">
                <label style="text-align:right;margin-right:5%">You + </label>
                <input v-model="guest.attendingPlusOneCount" type="number" :min="0" :max="guest.reservedSeats - 1" @focus="$event.target.select()">
                <label style="margin-left:5%">guest(s)</label>
              </span>
            </template>
          </div>
          
          <h4 style="text-align: left;" class="submission-message"><strong>You currently have {{ totalRequestedSeats }} of your {{ guest.reservedSeats }} seats reserved.</strong></h4>
          <span style="display:flex;justify-content: center;">
            <button @click="submitRsvp">Submit RSVP</button>
          </span>
        </template>
      </div>
    </template>

     <!-- <button @click="uploadGuests">Upload guests</button> -->
  </div>
</template>

<script>
import { api } from '@/api.js'
import { mapMutations } from 'vuex';

export default {
  data() {
    return {
      guestId: -1,
      guest: {
        fullName: '',
        rsvpCode: '',
        email: '',
        isAttending: false,
        attendingPlusOneCount: 0,
        reservedSeats: 2,
        hasMadeFirstSubmission: false
      },
      showInvitationNotFoundError: false,
      guestFound: false,
      showSubmissionSummary: true,
      showSubmissionError: false,
    }
  },
  computed:{
    getGuestDocumentId(){
      return this.guestId;
    },
    totalRequestedSeats(){
      let count = 0;
      if(this.guest.isAttending)
        count += 1;
      else
        return count;

      if(this.guest.reservedSeats > 1){
        if(this.guest.attendingPlusOneCount < 0)
          this.guest.attendingPlusOneCount = 0         

        count += Number(this.guest.attendingPlusOneCount)
      }

      return count;
    }
  },
  methods: {
    ...mapMutations(['updateUserContext', 'setGuestValid']),
    async uploadGuests(){
      await api.uploadGuests();
    },
    async authUser(){
      try {
        // DEBUG TO PREVENT ADDITIONAL DATABASE READS 
        // this.guestFound = true; 
        // this.guest.hasMadeFirstSubmission = true; 
        // return;
        let guest = await api.getGuestByRsvpCode(this.guest.rsvpCode);
        if(!guest){
          // this.showInvitationNotFoundError = true;
          this.$toast.error("Sorry, we could not find your invitation. Make sure you've entered the code from your invitation correctly. Code is case-sensitve.")
          this.setGuestValid(false);
          this.guestFound = false;
          return;
        }

        if(guest.info.rsvpCode == this.guest.rsvpCode){
          this.guestFound = true;
          this.guestId = guest.id;
          this.setGuestValid(true)

          if(guest.info.isWeddingParty){
            localStorage.setItem("isSilva2026WeddingParty", true);
            this.updateUserContext(guest.info.isWeddingParty);
          }

          let guestInfo = guest.info;
          this.guest.fullName = guestInfo.fullName || '';
          this.guest.email = guestInfo.email || '';
          this.guest.isAttending = !!guestInfo.isAttending;
          this.guest.attendingPlusOneCount = guestInfo.attendingPlusOneCount || 0;
          this.guest.reservedSeats = guestInfo.reservedSeats || 1;
          this.guest.hasMadeFirstSubmission = guestInfo.hasMadeFirstSubmission || false;
        }
      } catch (error) {
        console.error('Error fetching users:', error)
        this.setGuestValid(false)
      }
    },
    isValidEmail(){
      if(!this.guest.email)
        return false;

      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      return emailRegex.test(this.guest.email);
    },  
    updateToastPosition() {
      if (window.visualViewport) {
        const toastContainer = document.querySelector('.Vue-Toastification__container.bottom-center');
        if (toastContainer) {
          const scale = window.visualViewport.scale;
          const offsetY = window.visualViewport.pageTop - window.scrollY;
          
          toastContainer.style.transform = `translateY(${-offsetY}px) scale(${1/scale})`;
          toastContainer.style.bottom = '20px'; // your desired bottom margin
        }
      }
    },
    async submitRsvp(){
      this.$toast.error(`Unfortunately, your reservation status could not be updated as the submission deadline was on February 7th. Please contact Ruben or Jessie to change your reservation status.`)

      return
      try{
        // debugger
        if(!this.isValidEmail()){
          this.$toast.error(`Please enter a valid email address.`);
          return
        }

        if(isNaN(Number(this.guest.attendingPlusOneCount)))
        {
          this.$toast.error(`Please enter a valid, non-negative number of guests.`);
          return
        }

        if(this.guest.reservedSeats > 1){
          if(!this.guest.isAttending || this.guest.attendingPlusOneCount < 1)
            this.guest.attendingPlusOneCount = 0;
          else if(this.guest.attendingPlusOneCount > this.guest.reservedSeats - 1){
            this.$toast.error(`The number of guests you entered exceeds the total number of seats reserved in your name. Please enter no more than ${this.guest.reservedSeats - 1} guest(s).`);
            return;
          }
        }

        if(this.guest.hasMadeFirstSubmission == false)
          this.guest.hasMadeFirstSubmission = true;

        this.guest.attendingPlusOneCount = Number(this.guest.attendingPlusOneCount);
        debugger
        await api.updateGuest(this.getGuestDocumentId, this.guest)
        this.$toast.success("RSVP Updated.")
      } catch (error) {
        console.error('Error updating rsvp: ', error)
        // this.showSubmissionError = true;
        this.$toast.error("Something went wrong during your submission. Refresh the page and try again. If the issue persists, contact Jessie or Ruben through text or email.")
      }
      this.showSubmissionSummary = true;
    }
  },
  mounted() {
    this.updateToastPosition();
    if (window.visualViewport) {
      window.visualViewport.addEventListener('resize', this.updateToastPosition);
      window.visualViewport.addEventListener('scroll', this.updateToastPosition);
    }
  },
  beforeDestroy() {
    if (window.visualViewport) {
      window.visualViewport.removeEventListener('resize', this.updateToastPosition);
      window.visualViewport.removeEventListener('scroll', this.updateToastPosition);
    }
  }
}
</script>

<style scoped>
input,
button,
input::placeholder,
textarea::placeholder { 
  font-family: "JHandwriting";
  font-style: normal
}

.rsvp-widget { 
  margin: 0% 2%; 
}

.card { 
  max-width: 500px;
  width: 100%;
  margin: 0 auto;
  box-sizing: border-box;
}

h1{
  margin-top: 0%;
  margin-bottom: 0%;
}

/* Typography */
h3, h4 {
  margin-bottom: 12px;
  font-weight: 600;
  line-height: 1;
  text-align: center;
  margin-top:12px;
}


input, select, textarea { 
  width:100%; 
  height:80%;
  padding:12px; 
  box-shadow: none;
  background: none;
  border: none;
  border-radius:10px; 
  margin-top:6px; 
  box-sizing: border-box; 
  font-size: 1rem;
}

input{
  border:1px solid black; 
}

/* Buttons */
button { 
  margin-top:14px; 
  padding:12px 16px; 
  border-radius:12px; 
  border:0; 
  background:#111827; 
  color:#fff; 
  cursor:pointer; 
  width: 75%; 
  height:20%;
  justify-self: center;
   display: block;
}

/* Radios */


.radio-group {
  display: flex;              /* put all radios in a row */
  gap: 20%;  
  cursor: pointer;                /* space between each radio+label */
}

.radio-label {
  display: inline-flex;        /* keep radio + text aligned */
  align-items: center;         /* vertical alignment */
  cursor: pointer;
  margin-left:2%;
}

.radio-group input[type="radio"] {
   accent-color: var(--clr-moss-green);
}

/* Textarea */
textarea {
  resize: vertical;
  min-height: 60px;
}

.submission-summary-details{
  row-gap: 1rem;
}

@media (max-width: 1300px) {
   span, b, label, input, select, textarea { 
    font-size: 20px;
  }

  .submission-summary-details, .submission-details{
    row-gap: 5px;
  }

  h3, h4 {
    font-size: 20px;
  }

  button { 
    width: 70%; 
    height:10%;
  }
}

@media (max-width: 1024px) { /** ipad pro */
  span, b, label, input, select, textarea { 
    font-size: 25px;
  }

  .submission-summary-details, .submission-details{
    row-gap: 15px;
  }

  h1{
    font-size: 30px;
  }

  h3, h4 {
    font-size: 28px;
  }

  button { 
    width: 70%; 
    height:10%;
  }
}

@media (max-width: 912px) { /** surface pro */
  span, b, label, input, select, textarea { 
    font-size: 23px;
  }

  .submission-summary-details, .submission-details{
    row-gap: 13px;
  }

  h3, h4 {
    font-size: 25px;
  }

  button { 
    width: 70%; 
    height:10%;
  }
}

@media (max-width: 820px) { /** ipad air */
  span, b, label, input, select, textarea { 
    font-size: 25px;
  }

  .submission-summary-details, .submission-details{
    row-gap: 12px;
  }

  h3, h4 {
    font-size: 23px;
  }

  button { 
    width: 70%; 
    height:10%;
  }
}

@media (max-width: 540px) { /** surface duo */
  span, b, label, input, select, textarea { 
    font-size: 14px;
  }

  .submission-summary-details, .submission-details{
    row-gap: 5px;
  }

  h3, h4 {
    font-size: 16px;
  }

  button { 
    width: 70%; 
    height:10%;
  }
}

@media (max-width: 430px) { /* iPhone 14 pro max */
  span, b, label, input, select, textarea { 
    font-size: 12px;
  }

  .submission-summary-details, .submission-details{
    row-gap: 2px;
  }

  h1{
    font-size:16px;
  }

  h3, h4 {
    font-size: 14px;
  }

  button { 
    width: 70%; 
    height:10%;
  }

  .radio-group input[type="radio"] {
    transform: scale(0.5);       /* shrink size if needed */
  }

}

@media (max-width: 389px) { /* samsung galaxy s8+ */
  span, b, label, input, select, textarea { 
    font-size: 8px;
  }

  .submission-summary-details, .submission-details{
    row-gap: 2px;
  }

  h3, h4 {
    font-size: 9px;
  }

  button { 
    width: 70%; 
    height:5%;
  }

  .radio-group input[type="radio"] {
   
    transform: scale(0.5);       /* shrink size if needed */
  }
}

@media (max-width: 360px) { /* samsung galaxy s8+ */
  span, b, label, input, select, textarea { 
    font-size: 10px;
  }

  .submission-summary-details, .submission-details{
    row-gap: 2px;
  }

  h3, h4 {
    font-size: 12px;
  }

  button { 
    width: 70%; 
    height:5%;
  }

  .radio-group input[type="radio"] {
    transform: scale(0.5);       /* shrink size if needed */
  }
}

@media (max-width: 344px) { /* galaxy fold */
  span, b, label, input, select, textarea { 
    font-size: 10px;
  }

  .submission-summary-details, .submission-details{
    row-gap: 1px;
  }

  h3, h4 {
    font-size: 12px;
  }

  button { 
    width: 70%; 
    height:2%;
    font-size: 8px;
  }

  .radio-group input[type="radio"] {
    transform: scale(0.5);       /* shrink size if needed */
  }
}

</style>
